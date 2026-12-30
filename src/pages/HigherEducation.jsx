import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import { COLLEGES, DEPARTMENTS, DEPARTMENT_MAP, SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { REGIONS, SCHOOLS, SCHOOL_MAP } from '../data/higherEducation/schools';
import { useCourses, useSavedCourses } from '../lib/useCourses';
import { useOcwData } from '../lib/useOcwData';
import { useLanguage } from '../context/LanguageContext';

const RESULT_LIMIT = 30;
const normalize = text => text.normalize('NFKC').toLowerCase().replaceAll('臺', '台');
const terms = item => item ? item.zh + ' ' + item.en : '';
const FEATURED_SUBJECTS = ['cheme-2', 'math-1', 'math-2', 'cs-3', 'physics-1', 'chemistry-2', 'cs-12', 'economics-1'];


export default function HigherEducation() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const name = (x) => (zh ? x.zh : x.en);
    const { courses, status } = useCourses();
    const { saved, toggle } = useSavedCourses();
    const { data: booksIndex } = useOcwData('books/index');
    const [params, setParams] = useSearchParams();
    const query = params.get('q') || '';
    const region = params.get('region') || '';
    const school = params.get('school') || '';
    const dept = params.get('dept') || '';
    const onlySaved = params.get('saved') === '1';
    function update(key, value) {
        const next = new URLSearchParams(params);
        next.delete('page');
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next, { replace: key === 'q' });
    }
    const setQuery = value => update('q', value);
    const { countByDept, schools, index } = useMemo(() => {
        const countByDept = {};
        const ids = new Set();
        const index = courses.map(c => {
            ids.add(c.s);
            c.d.forEach(d => { countByDept[d] = (countByDept[d] || 0) + 1; });
            const sc = SCHOOL_MAP[c.s];
            return normalize([c.c, c.n, c.t, c.y, sc.short, terms(sc), sc.enShort,
                ...c.d.map(id => terms(DEPARTMENT_MAP[id])),
                ...c.k.map(id => terms(SUBJECT_MAP[id]))].join(' '));
        });
        return { countByDept, schools: [...ids].sort(), index };
    }, [courses]);

    const q = normalize(query.trim());
    const filtered = region || school || dept || onlySaved;
    const hits = useMemo(() => {
        if (!q && !filtered) return null;
        const words = q.split(/\s+/);
        const has = text => words.every(w => text.includes(w));
        const subjects = filtered ? [] : DEPARTMENTS.flatMap(dept => dept.subjects
            .filter(s => has(normalize(terms(s))))
            .map(s => ({ ...s, dept })));
        const departments = filtered ? [] : DEPARTMENTS.filter(d => has(normalize(terms(d))));
        const found = courses.filter((c, i) => (!region || SCHOOL_MAP[c.s]?.region === region)
            && (!school || c.s === school)
            && (!dept || c.d.includes(dept)) && (!onlySaved || saved.includes(c.u)) && has(index[i]));
        return { subjects, departments, found };
    }, [q, courses, index, filtered, region, school, dept, onlySaved, saved]);

    const pages = Math.ceil((hits?.found.length || 0) / RESULT_LIMIT);
    const page = Math.max(1, Math.min(pages, parseInt(params.get('page'), 10) || 1));
    const start = (page - 1) * RESULT_LIMIT;
    function turn(n) {
        update('page', String(n));
        document.getElementById('course-results')?.focus();
    }

    const subjectTotal = DEPARTMENTS.reduce((n, d) => n + d.subjects.length, 0);
    const bookStats = useMemo(() => {
        if (!booksIndex) return null;
        const entries = Object.values(booksIndex);
        return {
            books: entries.length,
            pages: entries.reduce((sum, item) => sum + (item?.[0] || 0), 0),
        };
    }, [booksIndex]);

    return (
        <PageShell title={zh ? '高等教育' : 'Higher Education'}>
            <header className="he-hero">
                <h1>{zh ? '想學哪一科，就看哪幾所大學怎麼教' : 'Pick a subject, compare how universities teach it'}</h1>
                <p>
                    {zh
                        ? `${DEPARTMENTS.length} 個系所、${subjectTotal} 個科目：先看各校實際怎麼開課、該先修什麼，再挑一門開放課程開始學${courses.length ? `，目前收錄 ${courses.length.toLocaleString()} 門` : ''}。`
                        : `${DEPARTMENTS.length} departments and ${subjectTotal} subjects. See how universities actually teach each one and what to take first, then pick an open course${courses.length ? ` from ${courses.length.toLocaleString()} listed here` : ''}.`}
                </p>
                <div className="he-stats" aria-label={zh ? '收錄統計' : 'Coverage stats'}>
                    <Link to="/higher-education/schools"><strong>{SCHOOLS.length}</strong><span>{zh ? '所世界與台灣頂大' : 'Universities'}</span></Link>
                    <div><strong>{DEPARTMENTS.length}</strong><span>{zh ? '個大學系所' : 'Departments'}</span></div>
                    <div><strong>{bookStats ? `${bookStats.books} / ${subjectTotal}` : subjectTotal}</strong><span>{zh ? '本完整教材與檢核' : 'Full Textbooks'}</span></div>
                    {bookStats && <div><strong>{bookStats.pages.toLocaleString()}</strong><span>{zh ? '頁免費 PDF 講義' : 'PDF Pages'}</span></div>}
                    {courses.length > 0 && <div><strong>{courses.length.toLocaleString()}</strong><span>{zh ? '門跨校開放課程' : 'Open Courses'}</span></div>}
                </div>
                <div className="he-search">
                    <Search size={18} aria-hidden="true" />
                    <input
                        type="search"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder={zh ? '搜尋科目、課名、學校或教師，例如：熱力學、MIT、柏克萊、台大' : 'Search subjects, courses, schools or instructors, e.g. thermodynamics, MIT, Berkeley'}
                        aria-label={zh ? '搜尋開放課程' : 'Search open courses'}
                    />
                    {query && (
                        <button type="button" onClick={() => setQuery('')} aria-label={zh ? '清除搜尋' : 'Clear search'}><X size={16} /></button>
                    )}
                </div>
                <div className="study-tools">
                    <select aria-label={zh ? '地區' : 'Region'} value={region} onChange={e => update('region', e.target.value)}>
                        <option value="">{zh ? '所有地區' : 'All regions'}</option>
                        {REGIONS.map(r => <option key={r.id} value={r.id}>{name(r)}</option>)}
                    </select>
                    <select aria-label={zh ? '學校' : 'School'} value={school} onChange={e => update('school', e.target.value)}>
                        <option value="">{zh ? '所有學校' : 'All schools'}</option>
                        {schools.filter(id => !region || SCHOOL_MAP[id]?.region === region).map(id => <option key={id} value={id}>{name(SCHOOL_MAP[id])}</option>)}
                    </select>
                    <select aria-label={zh ? '系所' : 'Department'} value={dept} onChange={e => update('dept', e.target.value)}>
                        <option value="">{zh ? '所有系所' : 'All departments'}</option>
                        {DEPARTMENTS.filter(d => countByDept[d.id]).map(d => <option key={d.id} value={d.id}>{name(d)}</option>)}
                    </select>
                    <button aria-pressed={onlySaved} onClick={() => update('saved', onlySaved ? '' : '1')}>{zh ? '已收藏' : 'Saved'} · {saved.length}</button>
                    {hits && <button onClick={() => setParams({})}>{zh ? '清除全部' : 'Reset all'}</button>}
                </div>
                {!hits && (
                    <>
                        <div className="he-quickbar">
                            <span>{zh ? '跨校對照精選' : 'Popular comparisons'}</span>
                            <div className="he-chips">
                                {FEATURED_SUBJECTS.map(id => SUBJECT_MAP[id]).filter(Boolean).map(s => (
                                    <Link key={s.id} to={`/higher-education/${s.dept.id}/${s.id}`} className="he-chip">
                                        {name(s)}<small>{name(s.dept)}</small>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="study-tools">{COLLEGES.map(c => <a key={c.id} href={'#' + c.id}>{name(c)}</a>)}</div>
                    </>
                )}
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
                    <h2 id="course-results" tabIndex={-1}>{zh ? `課程（${hits.found.length}）` : `Courses (${hits.found.length})`}</h2>
                    {status === 'loading' ? <p>{zh ? '正在載入課程…' : 'Loading courses…'}</p> : status === 'error' ? null : onlySaved && !saved.length ? (
                        <p className="he-empty">{zh ? '點課程旁的書籤，即可在這台裝置收藏課程。' : 'Use the bookmark beside a course to save it on this device.'}</p>
                    ) : hits.found.length === 0 ? (
                        <p className="he-empty">{zh ? '沒有符合的課程。試試較短的關鍵字，或改用英文課名搜尋。' : 'No matching courses. Try a shorter keyword or the Chinese title.'}</p>
                    ) : (
                        <ul className="he-courses">
                            {hits.found.slice(start, start + RESULT_LIMIT).map(c => (
                                <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={toggle} />
                            ))}
                        </ul>
                    )}
                    {hits.found.length > RESULT_LIMIT && (
                        <nav className="study-tools" aria-label={zh ? '課程分頁' : 'Course pages'}>
                            <button disabled={page === 1} onClick={() => turn(page - 1)}>{zh ? '上一頁' : 'Previous'}</button>
                            <span>{page} / {pages}</span>
                            <button disabled={page === pages} onClick={() => turn(page + 1)}>{zh ? '下一頁' : 'Next'}</button>
                        </nav>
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
