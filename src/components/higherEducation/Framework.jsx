import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

// 知識框架：先修科目、本科各階段的章節、後續科目
export default function Framework({ stages, units, base, done, before, after, zh }) {
    return (
        <div className="he-frame" lang="zh-Hant">
            {before.length > 0 && <p className="he-frame__edge"><span>{zh ? '先備知識' : 'Before'}</span>{before}</p>}
            <ol className="he-frame__stages">
                {stages.map(([title, chapters]) => (
                    <li key={title}>
                        <h3>{title}</h3>
                        <ul>
                            {chapters.map(i => (
                                <li key={i}>
                                    <Link to={`${base}/${i + 1}`} className={done.includes(units[i].t) ? 'is-done' : ''}>
                                        <span className="he-frame__no">{done.includes(units[i].t) ? <Check size={14} aria-label={zh ? '已學完' : 'Done'} /> : i + 1}</span>
                                        <span><strong>{units[i].t}</strong><small>{units[i].c.q}</small></span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
            {after.length > 0 && <p className="he-frame__edge"><span>{zh ? '接著學' : 'Next'}</span>{after}</p>}
        </div>
    );
}
