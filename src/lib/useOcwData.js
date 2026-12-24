import { useEffect, useState } from 'react';

// public/ocw 底下的靜態資料：同一個檔案只抓一次，失敗後可重試
const cache = {};
const load = (path) => {
    cache[path] ||= fetch(`${import.meta.env.BASE_URL}ocw/${path}.json`)
        .then(r => {
            if (!r.ok) throw new Error(`${path}.json ${r.status}`);
            return r.json();
        })
        .catch(err => { delete cache[path]; throw err; });
    return cache[path];
};

export function useOcwData(path) {
    const [state, setState] = useState({ path: null, data: null, status: 'loading' });
    useEffect(() => {
        let alive = true;
        load(path)
            .then(data => alive && setState({ path, data, status: 'ready' }))
            .catch(() => alive && setState({ path, data: null, status: 'error' }));
        return () => { alive = false; };
    }, [path]);
    return state.path === path ? state : { data: null, status: 'loading' };
}
