import { useState } from 'react';

export function useStudyList(key, initial, size = initial.length) {
    const [temporary, setTemporary] = useState(false);
    const [items, setItems] = useState(() => {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            if (Array.isArray(value) && value.every(i => Number.isInteger(i) && i >= 0 && i < size)) return [...new Set(value)];
        } catch { /* 無法讀取時使用預設值 */ }
        return initial;
    });
    function save(next) {
        setItems(next);
        try {
            localStorage.setItem(key, JSON.stringify(next));
            setTemporary(false);
        } catch { setTemporary(true); }
    }
    return [items, save, temporary];
}
