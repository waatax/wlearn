import React from 'react';
import { Link } from 'react-router-dom';
import { COLLEGE_MAP, SUBJECT_MAP } from '../../data/higherEducation/taxonomy';
import { useLanguage } from '../../context/LanguageContext';

const YEARS = [
    { y: 1, zh: '大一', en: 'Year 1' },
    { y: 2, zh: '大二', en: 'Year 2' },
    { y: 3, zh: '大三', en: 'Year 3' },
    { y: 4, zh: '大四', en: 'Year 4' },
    { y: 0, zh: '選修與不限年級', en: 'Electives & any year' },
];

// 修課地圖：把本系科目與外系基礎科目依典型年級排成一條學習路線
export default function StudyMap({ dept, map, onPick }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const name = (x) => (zh ? x.zh : x.en);

    const own = dept.subjects.map(s => ({ ...s, y: map.subjects[s.id]?.y || 0, req: map.subjects[s.id]?.r || 0 }));
    const base = map.found
        .filter(([id]) => SUBJECT_MAP[id])
        .map(([id, req, y]) => ({ ...SUBJECT_MAP[id], y: y || 1, req, external: true }));
    const columns = YEARS
        .map(c => ({ ...c, items: [...base, ...own].filter(s => s.y === c.y).sort((a, b) => b.req - a.req) }))
        .filter(c => c.items.length > 0);
    if (columns.length < 2) return null;

    return (
        <section className="he-map" style={{ '--college': COLLEGE_MAP[dept.college].color }} aria-labelledby="he-map-title">
            <h2 id="he-map-title">{zh ? '修課地圖' : 'Study map'}</h2>
            <p className="he-map__note">
                {zh
                    ? '年級取自台灣各校學系公開的必修安排。虛線框是外系開的基礎科目。'
                    : 'Years follow the required courses published by departments in Taiwan. Dashed boxes are foundations taught by other departments.'}
            </p>
            <div className="he-map__grid">
                {columns.map(c => (
                    <div key={c.y} className="he-map__col">
                        <h3>{name(c)}</h3>
                        <ul>
                            {c.items.map(s => (
                                <li key={s.id}>
                                    {s.external ? (
                                        <Link to={`/higher-education/${s.dept.id}#${s.id}`} className="he-map__item is-external">
                                            {name(s)}<small>{name(s.dept)}</small>
                                        </Link>
                                    ) : (
                                        <a href={`#${s.id}`} className="he-map__item" onClick={e => { e.preventDefault(); onPick(s.id); }}>
                                            {name(s)}
                                            {s.req > 0 && <small>{zh ? `${s.req} 校必修` : `required at ${s.req}`}</small>}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
