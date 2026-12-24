import { useEffect, useState, useCallback } from 'react';

// 課程索引約數千筆，只在進入高等教育相關頁面時載入一次。
let cache = null;

const load = () => {
    if (!cache) {
        cache = fetch(import.meta.env.BASE_URL + 'ocw/courses.json')
            .then(r => {
                if (!r.ok) throw new Error(`courses.json ${r.status}`);
                return r.json();
            })
            .catch(err => { cache = null; throw err; });
    }
    return cache;
};

export function useCourses() {
    const [data, setData] = useState({ courses: [], updated: null, status: 'loading' });
    useEffect(() => {
        let alive = true;
        load()
            .then(d => alive && setData({ ...d, status: 'ready' }))
            .catch(() => alive && setData({ courses: [], updated: null, status: 'error' }));
        return () => { alive = false; };
    }, []);
    return data;
}

const KEY = 'wlearn_saved_courses';
const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

// 已存課程只放在使用者自己的瀏覽器
export function useSavedCourses() {
    const [saved, setSaved] = useState(read);
    const toggle = useCallback((url) => {
        const now = read();
        const next = now.includes(url) ? now.filter(u => u !== url) : [...now, url];
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* 無痕模式可能禁止寫入 */ }
        setSaved(next);
    }, []);
    return { saved, toggle };
}

const maps = {};
const loadMap = (deptId) => {
    maps[deptId] ||= fetch(`${import.meta.env.BASE_URL}ocw/map/${deptId}.json`)
        .then(r => {
            if (!r.ok) throw new Error(`map/${deptId}.json ${r.status}`);
            return r.json();
        })
        .catch(err => { delete maps[deptId]; throw err; });
    return maps[deptId];
};

// 單一系所的知識地圖：各校開課、典型年級、必修校數與先修科目
export function useCurriculum(deptId) {
    const [state, setState] = useState({ id: null, map: null, status: 'loading' });
    useEffect(() => {
        let alive = true;
        loadMap(deptId)
            .then(map => alive && setState({ id: deptId, map, status: 'ready' }))
            .catch(() => alive && setState({ id: deptId, map: null, status: 'error' }));
        return () => { alive = false; };
    }, [deptId]);
    return state.id === deptId ? state : { map: null, status: 'loading' };
}
