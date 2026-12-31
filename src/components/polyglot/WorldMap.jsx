import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { COMMON_PCT, WORLD_LANGS, percent } from '../../lib/usePolyglot';
import { useLanguage } from '../../context/LanguageContext';

const REGIONS = [
    ['world', '世界', 'World'],
    ['easia', '東亞與東南亞', 'East and Southeast Asia'],
    ['sasia', '南亞與中亞', 'South and Central Asia'],
    ['europe', '歐洲', 'Europe'],
    ['africa', '非洲與中東', 'Africa and Middle East'],
    ['namerica', '北美', 'North America'],
    ['latam', '拉丁美洲', 'Latin America'],
    ['oceania', '大洋洲', 'Oceania'],
];
const MAX_ZOOM = 14;
const FONT = 11.5;

const textWidth = (s) => [...s].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 1 : 0.56), 0);

// 把任意範圍放進地圖比例，並限制在底圖之內
function fit([x, y, w, h], base) {
    const [bx, by, bw, bh] = base;
    const ratio = bw / bh;
    let nw = Math.max(w, h * ratio, bw / MAX_ZOOM);
    nw = Math.min(nw, bw);
    const nh = nw / ratio;
    const nx = Math.min(Math.max(x + w / 2 - nw / 2, bx), bx + bw - nw);
    const ny = Math.min(Math.max(y + h / 2 - nh / 2, by), by + bh - nh);
    return [nx, ny, nw, nh];
}

function boundsOf(ids, terr) {
    const pts = ids.map(id => terr[id]).filter(t => t?.x !== undefined);
    if (!pts.length) return null;
    const x0 = Math.min(...pts.map(t => t.x - t.w / 2)), x1 = Math.max(...pts.map(t => t.x + t.w / 2));
    const y0 = Math.min(...pts.map(t => t.y - t.w / 3)), y1 = Math.max(...pts.map(t => t.y + t.w / 3));
    const pad = 45;
    return [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2];
}

export default function WorldMap({ world, lang, usage, country, onPick, focus }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { terr, bg, view: base } = world;
    const name = (x) => (zh ? x.zh : x.en);

    const [view, setView] = useState(() => {
        if (focus && terr[focus]?.x !== undefined) return fit(boundsOf([focus], terr), base);
        const box = usage && boundsOf(usage.official.map(x => x.id), terr);
        // 只集中在一地的語言直接放大；跨洲的語言看全圖
        return box && box[2] < base[2] * 0.45 ? fit(box, base) : base;
    });
    const [region, setRegion] = useState(null);
    const [hover, setHover] = useState(null);
    const [width, setWidth] = useState(1000);
    const box = useRef(null);
    const pointers = useRef(new Map());
    const moved = useRef(false);

    useEffect(() => {
        const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
        ro.observe(box.current);
        return () => ro.disconnect();
    }, []);

    const unit = view[2] / width; // 一個螢幕像素等於多少地圖單位
    const zoomed = view[2] < base[2] - 0.5;
    const highlight = useMemo(() => {
        if (!usage) return null;
        const m = {};
        usage.official.forEach(x => { m[x.id] = 'is-official'; });
        usage.common.forEach(x => { m[x.id] = 'is-common'; });
        return m;
    }, [usage]);

    const fill = (id, t) => (highlight ? highlight[id] || '' : WORLD_LANGS.includes(t.m) ? `is-${t.m}` : '');

    const drawn = useMemo(() => Object.entries(terr).filter(([, t]) => t.x !== undefined), [terr]);

    // 由大到小放標籤，放不下或互相重疊就略過
    const labels = useMemo(() => {
        const placed = [], out = [];
        const size = FONT * unit;
        const order = [...drawn].sort((a, b) => (b[0] === country) - (a[0] === country) || b[1].w - a[1].w);
        for (const [id, t] of order) {
            if (highlight && !highlight[id] && id !== country) continue;
            if (t.dot && !zoomed && id !== country) continue;
            if (t.x < view[0] || t.x > view[0] + view[2] || t.y < view[1] || t.y > view[1] + view[3]) continue;
            const main = highlight ? (zh ? t.zh : t.en) : (zh ? world.lang[t.m].zh : world.lang[t.m].en).replace(/（.*$/, '');
            const sub = highlight ? '' : (zh ? t.zh : t.en);
            const room = t.w * (id === country || highlight || zoomed ? 1.7 : 1.05);
            const w = textWidth(main) * size;
            if (w > room && id !== country) continue;
            const two = sub && textWidth(sub) * size * 0.85 < room && t.w / unit > 58;
            const bw = Math.max(w, two ? textWidth(sub) * size * 0.85 : 0), h = size * (two ? 2.3 : 1.25);
            const r = [t.x - bw / 2, t.y - h / 2, t.x + bw / 2, t.y + h / 2];
            if (placed.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1])) continue;
            placed.push(r);
            out.push({ id, x: t.x, y: t.y, main, sub: two ? sub : null });
        }
        return out;
    }, [drawn, highlight, country, view, unit, zoomed, zh, world.lang]);

    const zoomBy = (f, cx = view[0] + view[2] / 2, cy = view[1] + view[3] / 2) => {
        setRegion(null);
        setView(([x, y, w]) => {
            const nw = Math.min(Math.max(w / f, base[2] / MAX_ZOOM), base[2]);
            const k = nw / w, nh = nw * base[3] / base[2];
            return fit([cx - (cx - x) * k, cy - (cy - y) * k, nw, nh], base);
        });
    };

    const at = (e) => {
        const r = box.current.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (pointers.current.size === 0) moved.current = false;
        pointers.current.set(e.pointerId, at(e));
    };
    const move = (e) => {
        const p = at(e);
        const prev = pointers.current.get(e.pointerId);
        if (prev) {
            const others = [...pointers.current.entries()].filter(([id]) => id !== e.pointerId);
            if (others.length) {
                const o = others[0][1];
                const d0 = Math.hypot(prev[0] - o[0], prev[1] - o[1]), d1 = Math.hypot(p[0] - o[0], p[1] - o[1]);
                if (d0 > 10) zoomBy(d1 / d0, view[0] + (p[0] + o[0]) / 2 * unit, view[1] + (p[1] + o[1]) / 2 * unit);
                moved.current = true;
                pointers.current.set(e.pointerId, p);
            } else if (zoomed && (moved.current || Math.hypot(p[0] - prev[0], p[1] - prev[1]) > 4)) {
                moved.current = true;
                setHover(null);
                setRegion(null);
                pointers.current.set(e.pointerId, p);
                setView(v => fit([v[0] - (p[0] - prev[0]) * unit, v[1] - (p[1] - prev[1]) * unit, v[2], v[3]], base));
            }
            return;
        }
        if (e.pointerType !== 'mouse') return;
        const id = e.target.dataset?.id;
        setHover(id ? { id, x: p[0], y: p[1] } : null);
    };
    const up = (e) => pointers.current.delete(e.pointerId);
    const click = (e) => {
        if (moved.current) return;
        const id = e.target.dataset?.id;
        if (id) onPick(id);
    };

    const pickRegion = (id) => {
        setRegion(id);
        setView(id === 'world' ? base : fit(world.regions[id], base));
    };

    const tip = hover && terr[hover.id];
    const tipLang = tip && lang && tip.l.find(x => x[0] === lang);

    return (
        <div className="pg-map">
            <div className="pg-regions" role="group" aria-label={zh ? '放大區域' : 'Zoom to a region'}>
                {REGIONS.map(([id, z, en]) => (
                    <button key={id} type="button" aria-pressed={id === 'world' ? !zoomed : region === id} onClick={() => pickRegion(id)}>{zh ? z : en}</button>
                ))}
            </div>
            <div
                ref={box}
                className={`pg-map__box${zoomed ? ' is-zoomed' : ''}`}
                style={{ aspectRatio: `${base[2]} / ${base[3]}` }}
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={up}
                onPointerLeave={(e) => { up(e); setHover(null); }}
                onClick={click}
            >
                <svg
                    viewBox={view.join(' ')}
                    role="img"
                    aria-label={lang
                        ? (zh ? `世界地圖：使用${name(world.lang[lang])}的國家` : `World map of countries using ${name(world.lang[lang])}`)
                        : (zh ? '世界地圖：各國主要語言。完整文字資料在下方的國家與語言對照表。' : 'World map of main languages by country. The full data is in the table below.')}
                >
                    <g className={`pg-land${highlight ? ' has-lang' : ''}`}>
                        {bg.map((d, i) => <path key={i} d={d} />)}
                        {drawn.map(([id, t]) => t.d && <path key={id} data-id={id} d={t.d} className={fill(id, t)} />)}
                        {drawn.map(([id, t]) => t.dot && (
                            <circle key={id} data-id={id} cx={t.x} cy={t.y} r={(highlight?.[id] ? 4 : zoomed ? 3.5 : 2) * unit} className={fill(id, t)} />
                        ))}
                        {country && terr[country]?.d && <path d={terr[country].d} className="pg-picked" />}
                        {country && terr[country]?.dot && <circle cx={terr[country].x} cy={terr[country].y} r={7 * unit} className="pg-picked" />}
                    </g>
                    <g className="pg-labels" fontSize={FONT * unit} strokeWidth={3 * unit} aria-hidden="true">
                        {labels.map(l => (
                            <text key={l.id} x={l.x} y={l.y} dy={l.sub ? 0 : '.35em'}>
                                {l.main}
                                {l.sub && <tspan x={l.x} dy="1.15em" fontSize={FONT * unit * 0.85} className="pg-labels__sub">{l.sub}</tspan>}
                            </text>
                        ))}
                    </g>
                </svg>
                {tip && (
                    <div className={`pg-tip${hover.x > width * 0.7 ? ' is-left' : ''}`} style={{ left: hover.x, top: hover.y }}>
                        <strong>{name(tip)}</strong>
                        {lang
                            ? <span>{tipLang ? `${name(world.lang[lang])} ${percent(tipLang[1])}` : (zh ? `${name(world.lang[lang])}使用者很少或沒有資料` : `Little or no ${name(world.lang[lang])} recorded`)}</span>
                            : tip.l.slice(0, 3).map(x => <span key={x[0]}>{name(world.lang[x[0]])} {percent(x[1])}</span>)}
                    </div>
                )}
            </div>
            <small className="pg-note">{zh ? 'Web Mercator 投影 · 高緯度地區的面積會被放大。' : 'Web Mercator · Areas appear larger at high latitudes.'}</small>
            <div className="pg-foot">
                {highlight && (
                    <p className="pg-key">
                        <span><i className="is-official" />{zh ? '官方語言' : 'Official language'}</span>
                        <span><i className="is-common" />{zh ? `非全國官方，但 ${COMMON_PCT}% 以上的人會說` : `Not a national official language, spoken by ${COMMON_PCT}% or more`}</span>
                    </p>
                )}
                <div className="pg-zoom">
                    <button type="button" disabled={!zoomed} onClick={() => zoomBy(1 / 1.7)} aria-label={zh ? '縮小' : 'Zoom out'}><Minus size={18} /></button>
                    <button type="button" onClick={() => zoomBy(1.7)} aria-label={zh ? '放大' : 'Zoom in'}><Plus size={18} /></button>
                </div>
            </div>
        </div>
    );
}
