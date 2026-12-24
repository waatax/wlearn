import React from 'react';

// 把 x_{i}、e^{−E/kT} 這種上下標記號轉成 <sub>、<sup>，可巢狀
function parse(text) {
    const out = [];
    let buffer = '';
    const flush = () => { if (buffer) out.push(buffer); buffer = ''; };
    for (let i = 0; i < text.length; i++) {
        if ((text[i] !== '_' && text[i] !== '^') || text[i + 1] !== '{') { buffer += text[i]; continue; }
        let depth = 1;
        let end = i + 2;
        while (end < text.length && depth > 0) {
            if (text[end] === '{') depth++;
            if (text[end] === '}') depth--;
            end++;
        }
        flush();
        const Tag = text[i] === '_' ? 'sub' : 'sup';
        out.push(<Tag key={i}>{parse(text.slice(i + 2, end - 1))}</Tag>);
        i = end - 1;
    }
    flush();
    return out;
}

export default function Rich({ children }) {
    return <>{parse(children)}</>;
}
