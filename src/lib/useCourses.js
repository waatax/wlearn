import { useState, useCallback } from 'react';
import { useOcwData } from './useOcwData';

const EMPTY = [];

// 課程索引約數千筆，只在進入高等教育相關頁面時載入一次。
export function useCourses() {
    const { data, status } = useOcwData('courses');
    return { courses: data?.courses || EMPTY, updated: data?.updated || null, status };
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

// 單一系所的知識地圖：各校開課、典型年級、必修校數與先修科目
export function useCurriculum(deptId) {
    const { data, status } = useOcwData(`map/${deptId}`);
    return { map: data, status };
}
