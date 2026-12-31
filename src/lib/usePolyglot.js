import { useEffect, useMemo, useState } from 'react';
import { SPEAKERS } from '../data/polyglot/speakers';

// 世界語言資料（國界＋各國語言）：只在進入 Polyglot 時下載一次，失敗後可重試
let cache = null;
const load = () => {
    cache ||= fetch(`${import.meta.env.BASE_URL}polyglot/world.json?v=mercator1`)
        .then(r => {
            if (!r.ok) throw new Error(`world.json ${r.status}`);
            return r.json();
        })
        .then(world => {
            // 全球總人數以 Ethnologue 為準，全站各處顯示同一個數字；其餘語言沿用 CLDR
            Object.entries(SPEAKERS).forEach(([id, [, total]]) => { world.lang[id].sp = total * 1e6; });
            return world;
        })
        .catch(err => { cache = null; throw err; });
    return cache;
};

export function useWorld() {
    const [state, setState] = useState({ world: null, status: 'loading' });
    useEffect(() => {
        let alive = true;
        load()
            .then(world => alive && setState({ world, status: 'ready' }))
            .catch(() => alive && setState({ world: null, status: 'error' }));
        return () => { alive = false; };
    }, []);
    return state;
}

// 總覽圖上色的七種跨國語言，其餘國家維持底色並直接標出語言名稱
export const WORLD_LANGS = ['en', 'fr', 'es', 'ar', 'pt', 'zh', 'ru'];

// 未列為官方語言，但至少這個比例的人會說，就視為「通用」
export const COMMON_PCT = 10;

// 某語言在各國的使用情形。地位：1 官方、2 地方官方、3 行政或工作語言、0 無
export function usageOf(world, lang) {
    const official = [], common = [], other = [];
    Object.entries(world.terr).forEach(([id, t]) => {
        const row = t.l.find(x => x[0] === lang);
        if (!row) return;
        const item = { id, t, pct: row[1], status: row[2] };
        if (item.status === 1) official.push(item);
        else if (item.pct >= COMMON_PCT) common.push(item);
        else other.push(item);
    });
    const bySpeakers = (a, b) => b.t.pop * b.pct - a.t.pop * a.pct;
    return { official: official.sort(bySpeakers), common: common.sort(bySpeakers), other: other.sort(bySpeakers) };
}

export const useUsage = (world, lang) => useMemo(() => (world && lang ? usageOf(world, lang) : null), [world, lang]);

export function speakers(n, zh) {
    if (zh) return n >= 1e8 ? `約 ${(Math.round(n / 1e7) / 10).toFixed(1)} 億人` : n >= 1e4 ? `約 ${Math.round(n / 1e4).toLocaleString()} 萬人` : `約 ${n.toLocaleString()} 人`;
    return n >= 1e9 ? `about ${(n / 1e9).toFixed(1)} billion` : n >= 1e6 ? `about ${Math.round(n / 1e6)} million` : `about ${n.toLocaleString()}`;
}

export const percent = (p) => (p < 1 ? '<1%' : `${Math.round(p)}%`);

export const nationCount = (list) => list.filter(x => !x.t.dep).length;

// 列為全國官方語言的國家數，由多到少
export function rankByNations(world, limit) {
    const count = {};
    Object.values(world.terr).filter(t => !t.dep).forEach(t => t.l.forEach(([id, , status]) => {
        if (status === 1) count[id] = (count[id] || 0) + 1;
    }));
    return Object.entries(count).sort((a, b) => b[1] - a[1] || world.lang[b[0]].sp - world.lang[a[0]].sp).slice(0, limit);
}
