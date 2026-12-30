import React from 'react';

// 解析內文中的 **粗體**、*斜體*（如學名）、`行內程式碼` 與巢狀 x_{i}、e^{−E/kT} 上下標
function parseSubSup(text, keyPrefix = '') {
    const out = [];
    let buffer = '';
    let seq = 0;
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
        if (depth !== 0) { buffer += text[i]; continue; }
        flush();
        const Tag = text[i] === '_' ? 'sub' : 'sup';
        out.push(<Tag key={`${keyPrefix}s${seq++}`}>{parseSubSup(text.slice(i + 2, end - 1), `${keyPrefix}s${seq}_`)}</Tag>);
        i = end - 1;
    }
    flush();
    return out;
}

// 支援 **粗體**、`程式碼` 及拉丁學名等 *斜體*（避開算式中的空格乘號）
const INLINE_RE = /(\*\*[^*\n]+?\*\*|`[^`\n]+?`|(?<![A-Za-z0-9*])\*[A-Za-z][^*\n]*?[A-Za-z0-9.)]\*(?![*]))/g;

function parseInline(text) {
    if (typeof text !== 'string' || !text) return text;
    if (!text.includes('**') && !text.includes('`') && !text.includes('*')) {
        return parseSubSup(text);
    }
    const parts = text.split(INLINE_RE);
    return parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return <strong key={`b${idx}`}>{parseInline(part.slice(2, -2))}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return <code key={`c${idx}`}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2 && !part.startsWith('**')) {
            return <em key={`i${idx}`}>{parseSubSup(part.slice(1, -1), `i${idx}_`)}</em>;
        }
        return <React.Fragment key={`t${idx}`}>{parseSubSup(part, `t${idx}_`)}</React.Fragment>;
    });
}

export default function Rich({ children }) {
    return <>{parseInline(children)}</>;
}
