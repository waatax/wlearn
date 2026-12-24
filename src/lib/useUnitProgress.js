import { useCallback, useState } from 'react';

const KEY = 'wlearn_unit_progress';
const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
};

// 各科目已學完的單元，只存在使用者自己的瀏覽器
export function useUnitProgress(subjectId) {
    const [all, setAll] = useState(read);
    const done = all[subjectId] || [];
    const toggle = useCallback((title) => {
        const now = read();
        const list = now[subjectId] || [];
        const next = { ...now, [subjectId]: list.includes(title) ? list.filter(t => t !== title) : [...list, title] };
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* 無痕模式可能禁止寫入 */ }
        setAll(next);
    }, [subjectId]);
    return { done, toggle };
}
