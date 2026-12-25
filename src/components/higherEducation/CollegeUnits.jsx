import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENT_MAP } from '../../data/higherEducation/taxonomy';
import { useLanguage } from '../../context/LanguageContext';

const LEVELS = [
    { key: '學', zh: '學士', en: 'Bachelor' },
    { key: '碩', zh: '碩士', en: 'Master' },
    { key: '專', zh: '碩士在職', en: 'Executive master' },
    { key: '業', zh: '專業學位', en: 'Professional' },
    { key: '博', zh: '博士', en: 'Doctorate' },
];

// 依官網核對的學校另有英文名（en）與學位代號（degrees）
function UnitRow({ unit: [name, dept, levels = '', students = 0, en = '', degrees = ''], zh }) {
    return (
        <li className="he-unitrow">
            <span className="he-unitrow__name">
                {dept && DEPARTMENT_MAP[dept]
                    ? <Link to={`/higher-education/${dept}`} title={zh ? `${DEPARTMENT_MAP[dept].zh}學什麼` : DEPARTMENT_MAP[dept].en}>{name}</Link>
                    : name}
                {en && <small lang="en">{en}</small>}
            </span>
            {levels && <span className="he-unitrow__levels" title={degrees || undefined}>{LEVELS.filter(l => levels.includes(l.key)).map(l => (zh ? l.zh : l.en)).join(zh ? '、' : ', ')}</span>}
            {students > 0 && <span className="he-unitrow__count">{students.toLocaleString()}{zh && ' 人'}</span>}
        </li>
    );
}

// 學院與系所：有學制資料的學校可依學士、碩士、博士篩選
export default function CollegeUnits({ colleges, extra = [] }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const [level, setLevel] = useState('');
    const all = [...colleges.flatMap(c => c[2]), ...extra.map(([n, l, s]) => [n, null, l, s])];
    const counts = LEVELS.map(l => [l, all.filter(u => u[2]?.includes(l.key)).length]).filter(([, n]) => n > 0);
    const visible = (u) => !level || u[2]?.includes(level);

    return (
        <>
            {counts.length > 0 && (
                <div className="he-filter" role="group" aria-label={zh ? '依學制篩選' : 'Filter by degree'}>
                    <button type="button" className={level === '' ? 'is-active' : ''} aria-pressed={level === ''} onClick={() => setLevel('')}>{zh ? '全部' : 'All'}<small>{all.length}</small></button>
                    {counts.map(([l, n]) => (
                        <button type="button" key={l.key} className={level === l.key ? 'is-active' : ''} aria-pressed={level === l.key} onClick={() => setLevel(l.key)}>{zh ? l.zh : l.en}<small>{n}</small></button>
                    ))}
                </div>
            )}
            {colleges.map(([name, en, depts, note, clinical = []], i) => {
                const list = depts.filter(visible);
                if (!list.length && (level || !clinical.length)) return null;
                return (
                    <section key={name} id={`college-${i + 1}`} className="he-faculty">
                        <header>
                            <h3>{name}</h3>
                            {en && <p className="he-faculty__en">{en}</p>}
                            {note && <p>{note}</p>}
                        </header>
                        <ul className={list.some(u => u[2]) ? '' : 'is-plain'}>{list.map(u => <UnitRow key={u[0] + (u[4] || '')} unit={u} zh={zh} />)}</ul>
                        {!level && clinical.length > 0 && (
                            <details className="he-fold">
                                <summary>{zh ? '臨床與附屬教學單位' : 'Clinical and affiliated units'}<small>{clinical.length}</small></summary>
                                <p className="he-clinical">{clinical.map(([z, e]) => (zh ? z : e || z)).join(zh ? '、' : ', ')}</p>
                            </details>
                        )}
                    </section>
                );
            })}
            {extra.some(([n, l]) => visible([n, null, l])) && (
                <section id="programmes" className="he-faculty">
                    <header>
                        <h3>{zh ? '跨院學位學程與專班' : 'Cross-college programmes'}</h3>
                        <p>{zh ? '由多個系所合開，或針對在職、國際與產業需求開設的學位。' : 'Joint, executive, international and industry programmes.'}</p>
                    </header>
                    <ul>{extra.map(([n, l, s]) => [n, null, l, s]).filter(visible).map(u => <UnitRow key={u[0]} unit={u} zh={zh} />)}</ul>
                </section>
            )}
        </>
    );
}
