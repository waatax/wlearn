import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import { COLLEGES, DEPARTMENTS } from '../data/higherEducation/taxonomy';
import { SCHOOL_MAP } from '../data/higherEducation/schools';
import { useCourses, useSavedCourses } from '../lib/useCourses';
import { useLanguage } from '../context/LanguageContext';

const RESULT_LIMIT = 60;

export default function HigherEducation() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const name = (x) => (zh ? x.zh : x.en);
    const { courses, status } = useCourses();
    const { saved, toggle } = useSavedCourses();
    const [query, setQuery] = useState('');

    const countByDept = useMemo(() => {
        const m = {};
        courses.forEach(c => c.d.forEach(d => { m[d] = (m[d] || 0) + 1; }));
        return m;
    }, [courses]);

    const q = query.trim().toLowerCase();
    const hits = useMemo(() => {
        if (!q) return null;
        const words = q.split(/\s+/);
        const has = (text) => { const t = text.toLowerCase(); return words.every(w => t.includes(w)); };
        const subjects = DEPARTMENTS.flatMap(dept => dept.subjects
            .filter(s => has(`${s.zh} ${s.en}`))
            .map(s => ({ ...s, dept })));
        const departments = DEPARTMENTS.filter(d => has(`${d.zh} ${d.en}`));
        const found = courses.filter(c => {
            const sc = SCHOOL_MAP[c.s];
            return has(`${c.c} ${c.n || ''} ${c.t || ''} ${sc.short} ${sc.zh} ${sc.en} ${sc.enShort}`);
        });
        return { subjects, departments, found };
    }, [q, courses]);

    const subjectTotal = DEPARTMENTS.reduce((n, d) => n + d.subjects.length, 0);

    return (
        <PageShell title={zh ? '高等教育' : 'Higher Education'}>
            <header className="he-hero">
                <h1>{zh ? '想學哪一科，就看哪幾所大學怎麼教' : 'Pick a subject, compare how universities teach it'}</h1>
                <p>
                    {zh
                        ? `${DEPARTMENTS.length} 個系所、${subjectTotal} 個科目：先看各校實際怎麼開課、該先修什麼，再挑一門開放課程開始學${courses.length ? `，目前收錄 ${courses.length.toLocaleString()} 門` : ''}。`
                        : `${DEPARTMENTS.length} departments and ${subjectTotal} subjects. See how universities actually teach each one and what to take first, then pick an open course${courses.length ? ` from ${courses.length.toLocaleString()} listed here` : ''}.`}
                </p>
                <div className="he-search">
                    <Search size={18} aria-hidden="true" />
                    <input
                        type="search"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder={zh ? '搜尋科目、課名或教師，例如：熱力學' : 'Search subjects, courses or instructors, e.g. thermodynamics'}
                        aria-label={zh ? '搜尋開放課程' : 'Search open courses'}
                    />
                    {query && (
                        <button type="button" onClick={() => setQuery('')} aria-label={zh ? '清除搜尋' : 'Clear search'}><X size={16} /></button>
                    )}
                </div>
            </header>

            {status === 'error' && (
                <p className="he-notice" role="alert">
                    {zh ? '課程索引載入失敗。請檢查網路後重新整理頁面。' : 'The course index did not load. Check your connection and refresh.'}
                </p>
            )}

            {hits ? (
                <section className="he-results" aria-live="polite">
                    {(hits.departments.length > 0 || hits.subjects.length > 0) && (
                        <>
                            <h2>{zh ? '系所與科目' : 'Departments and subjects'}</h2>
                            <div className="he-chips">
                                {hits.departments.map(d => (
                                    <Link key={d.id} to={`/higher-education/${d.id}`} className="he-chip is-strong">{name(d)}</Link>
                                ))}
                                {hits.subjects.map(s => (
                                    <Link key={s.id} to={`/higher-education/${s.dept.id}/${s.id}`} className="he-chip">
                                        {name(s)}<small>{name(s.dept)}</small>
                                    </Link>
                                ))}
                            </div>
                        </>
                    )}
                    <h2>{zh ? `課程（${hits.found.length}）` : `Courses (${hits.found.length})`}</h2>
                    {hits.found.length === 0 ? (
                        <p className="he-empty">{zh ? '沒有符合的課程。試試較短的關鍵字，或改用英文課名搜尋。' : 'No matching courses. Try a shorter keyword or the Chinese title.'}</p>
                    ) : (
                        <ul className="he-courses">
                            {hits.found.slice(0, RESULT_LIMIT).map(c => (
                                <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={toggle} />
                            ))}
                        </ul>
                    )}
                    {hits.found.length > RESULT_LIMIT && (
                        <p className="he-empty">{zh ? `只顯示前 ${RESULT_LIMIT} 門，輸入更多關鍵字可縮小範圍。` : `Showing the first ${RESULT_LIMIT}. Add a keyword to narrow it down.`}</p>
                    )}
                </section>
            ) : (
                COLLEGES.map(col => (
                    <section key={col.id} id={col.id} className="he-college" style={{ '--college': col.color }}>
                        <h2>{name(col)}</h2>
                        <div className="he-depts">
                            {DEPARTMENTS.filter(d => d.college === col.id).map(d => (
                                <Link key={d.id} to={`/higher-education/${d.id}`} className="he-dept">
                                    <span className="he-dept__name">{name(d)}</span>
                                    <span className="he-dept__subjects">{d.subjects.slice(0, 5).map(name).join(zh ? '、' : ', ')}</span>
                                    <span className="he-dept__count">
                                        {zh ? `${d.subjects.length} 科` : `${d.subjects.length} subjects`}
                                        {countByDept[d.id] ? (zh ? ` · ${countByDept[d.id]} 門課` : ` · ${countByDept[d.id]} courses`) : ''}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))
            )}
        </PageShell>
    );
}
