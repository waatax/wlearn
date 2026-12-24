import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SCHOOLS, SCHOOL_MAP, courseUrl } from '../../data/higherEducation/schools';

const PREVIEW = 8;

// 收合時輪流取各地區的學校，方便跨國比較
const mixRegions = (rows) => {
    const groups = {};
    rows.forEach(s => (groups[s.region] ||= []).push(s));
    const out = [];
    for (let i = 0; out.length < rows.length; i++) Object.values(groups).forEach(g => g[i] && out.push(g[i]));
    return out;
};

// 各校實際開的課：取自官方課程目錄
export default function Offerings({ offered, zh }) {
    const [open, setOpen] = useState(false);
    const rows = SCHOOLS.filter(s => offered[s.id]);
    const shown = open ? rows : mixRegions(rows).slice(0, PREVIEW);
    return (
        <div className="he-offer">
            <dl>
                {shown.map(s => (
                    <div key={s.id}>
                        <dt><Link to={`/higher-education/schools/${s.id}`}>{zh ? s.short : s.enShort}</Link></dt>
                        <dd>
                            {offered[s.id].map(([code, title, ref]) => {
                                const url = courseUrl(SCHOOL_MAP[s.id], code, ref);
                                const text = <>{code && <code>{code}</code>}{title}</>;
                                return url
                                    ? <a key={code + title} href={url} target="_blank" rel="noopener noreferrer">{text}</a>
                                    : <span key={code + title}>{text}</span>;
                            })}
                        </dd>
                    </div>
                ))}
            </dl>
            {rows.length > PREVIEW && (
                <button type="button" className="he-more" onClick={() => setOpen(!open)} aria-expanded={open}>
                    {open ? (zh ? '收合' : 'Show fewer') : (zh ? `顯示全部 ${rows.length} 校` : `Show all ${rows.length}`)}
                </button>
            )}
        </div>
    );
}
