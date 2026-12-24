import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import StudyMap from '../components/higherEducation/StudyMap';
import NotFound from './NotFound';
import { COLLEGE_MAP, DEPARTMENT_MAP, SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { SCHOOLS, SCHOOL_MAP, courseUrl, searchUrl } from '../data/higherEducation/schools';
import { useCourses, useCurriculum, useSavedCourses } from '../lib/useCourses';
import { useLanguage } from '../context/LanguageContext';

const PREVIEW = 6;
const OFFER_PREVIEW = 6;
const YEAR_ZH = { 1: '大一', 2: '大二', 3: '大三', 4: '大四' };
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const ORDER = Object.fromEntries(SCHOOLS.map((s, i) => [s.id, i]));

// 輪流取各校課程，讓收合狀態下就能看到不同學校
const interleave = (list) => {
    const groups = {};
    list.forEach(c => (groups[c.s] ||= []).push(c));
    const queues = Object.keys(groups).sort((a, b) => ORDER[a] - ORDER[b]).map(k => groups[k]);
    const out = [];
    for (let i = 0; out.length < list.length; i++) queues.forEach(g => g[i] && out.push(g[i]));
    return out;
};

const SubjectLinks = ({ ids, deptId, zh }) => ids.filter(id => SUBJECT_MAP[id]).map(id => {
    const s = SUBJECT_MAP[id];
    const label = zh ? s.zh : s.en;
    return s.dept.id === deptId
        ? <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a>
        : <Link key={id} to={`/higher-education/${s.dept.id}#${id}`}>{label}</Link>;
});

// 收合時輪流取各地區的學校，方便跨國比較
const mixRegions = (rows) => {
    const groups = {};
    rows.forEach(s => (groups[s.region] ||= []).push(s));
    const out = [];
    for (let i = 0; out.length < rows.length; i++) Object.values(groups).forEach(g => g[i] && out.push(g[i]));
    return out;
};

// 各校實際開的課：取自官方課程目錄
function Offerings({ info, school, zh }) {
    const [open, setOpen] = useState(false);
    const rows = SCHOOLS.filter(s => info.c[s.id] && (!school || s.id === school));
    if (rows.length === 0) return null;
    const shown = open ? rows : mixRegions(rows).slice(0, OFFER_PREVIEW);
    return (
        <div className="he-offer">
            <h3>{zh ? `各校怎麼開這門課（${rows.length} 校）` : `How ${rows.length} universities teach it`}</h3>
            <dl>
                {shown.map(s => (
                    <div key={s.id}>
                        <dt><Link to={`/higher-education/schools/${s.id}`}>{zh ? s.short : s.enShort}</Link></dt>
                        <dd>
                            {info.c[s.id].map(([code, title, ref]) => {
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
            {rows.length > OFFER_PREVIEW && (
                <button type="button" className="he-more" onClick={() => setOpen(!open)} aria-expanded={open}>
                    {open ? (zh ? '收合' : 'Show fewer') : (zh ? `顯示全部 ${rows.length} 校` : `Show all ${rows.length}`)}
                </button>
            )}
        </div>
    );
}

function Subject({ subject, deptId, info, tw, next, courses, school, saved, onToggle, ready }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const [open, setOpen] = useState(false);
    const [more, setMore] = useState(false);
    const shown = open ? courses : courses.slice(0, PREVIEW);
    const covered = new Set(courses.map(c => c.s));
    const others = SCHOOLS.filter(s => !covered.has(s.id) && (!school || s.id === school));

    return (
        <section id={subject.id} className="he-subject">
            <div className="he-subject__head">
                <h2>{zh ? subject.zh : subject.en}<small>{zh ? subject.en : subject.zh}</small></h2>
                {ready && <span>{zh ? `${courses.length} 門開放課程` : `${courses.length} open courses`}</span>}
            </div>
            {info && (info.y || info.r || info.p || next.length > 0) && (
                <p className="he-facts">
                    {info.r > 0 && <span>{zh ? `台灣 ${tw} 校中 ${info.r} 校必修` : `Required at ${info.r} of ${tw} universities in Taiwan`}</span>}
                    {info.y && <span>{zh ? `通常在${YEAR_ZH[info.y]}` : `Usually year ${info.y}`}</span>}
                    {info.p && <span>{zh ? '先修' : 'Take first'} <SubjectLinks ids={info.p} deptId={deptId} zh={zh} /></span>}
                    {next.length > 0 && <span>{zh ? '接著學' : 'Then'} <SubjectLinks ids={next.slice(0, 5)} deptId={deptId} zh={zh} /></span>}
                </p>
            )}
            {info && <Offerings info={info} school={school} zh={zh} />}
            {courses.length > 0 && <h3 className="he-label">{zh ? '開放課程' : 'Open courses'}</h3>}
            {courses.length > 0 && (
                <ul className="he-courses">
                    {shown.map(c => <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={onToggle} />)}
                </ul>
            )}
            {ready && courses.length === 0 && (
                <p className="he-empty">{zh ? '還沒有收錄這一科的開放課程，可以直接到各校搜尋。' : 'No open course listed for this subject yet. Search the universities directly.'}</p>
            )}
            <div className="he-subject__actions">
                {courses.length > PREVIEW && (
                    <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
                        {open ? (zh ? '收合' : 'Show fewer') : (zh ? `顯示全部 ${courses.length} 門` : `Show all ${courses.length}`)}
                    </button>
                )}
                {ready && others.length > 0 && (
                    <button type="button" onClick={() => setMore(!more)} aria-expanded={more || courses.length === 0}>
                        <Search size={13} aria-hidden="true" />{zh ? '到其他學校搜尋這一科' : 'Search other universities'}
                    </button>
                )}
            </div>
            {ready && (more || courses.length === 0) && (
                <div className="he-chips he-chips--search">
                    {others.map(s => (
                        <a key={s.id} href={searchUrl(s, subject)} target="_blank" rel="noopener noreferrer" className="he-chip">
                            <Search size={12} aria-hidden="true" />{zh ? s.short : s.enShort}
                        </a>
                    ))}
                </div>
            )}
        </section>
    );
}

export default function HigherEducationDept() {
    const { deptId } = useParams();
    const { hash } = useLocation();
    const { language } = useLanguage();
    const zh = language === 'zh';
    const dept = DEPARTMENT_MAP[deptId];
    const { courses, status } = useCourses();
    const { map } = useCurriculum(deptId);
    const { saved, toggle } = useSavedCourses();
    const [picked, setPicked] = useState('');
    const ready = status === 'ready';

    const mine = useMemo(() => courses.filter(c => c.d.includes(deptId)), [courses, deptId]);
    // 有開課資料或開放課程的學校
    const schools = useMemo(() => {
        const n = {};
        mine.forEach(c => { n[c.s] = (n[c.s] || 0) + 1; });
        if (map) Object.values(map.subjects).forEach(x => Object.keys(x.c).forEach(id => { n[id] ||= 0; }));
        return SCHOOLS.filter(s => s.id in n).map(s => ({ ...s, count: n[s.id] }));
    }, [mine, map]);
    // 先修關係反過來就是「接著學」
    const next = useMemo(() => {
        const m = {};
        if (map) Object.entries(map.subjects).forEach(([id, x]) => (x.p || []).forEach(p => (m[p] ||= []).push(id)));
        return m;
    }, [map]);
    // 換到另一個系所時，若該系沒有原本選的學校就視為全部學校
    const school = schools.some(s => s.id === picked) ? picked : '';

    const { bySubject, rest } = useMemo(() => {
        const list = school ? mine.filter(c => c.s === school) : mine;
        const map = {};
        const other = [];
        list.forEach(c => {
            const ids = c.k.filter(id => id.startsWith(`${deptId}-`));
            if (ids.length === 0) other.push(c);
            ids.forEach(id => (map[id] ||= []).push(c));
        });
        Object.keys(map).forEach(k => { map[k] = interleave(map[k]); });
        return { bySubject: map, rest: interleave(other) };
    }, [mine, school, deptId]);

    useEffect(() => {
        if (hash && ready && map) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, [hash, ready, map, deptId]);

    if (!dept) return <NotFound />;
    const college = COLLEGE_MAP[dept.college];
    const title = zh ? dept.zh : dept.en;

    return (
        <PageShell title={title} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: `/higher-education#${college.id}`, label: zh ? college.zh : college.en },
        ]}>
            <header className="he-dept-head" style={{ '--college': college.color }}>
                <h1>{title}</h1>
                <p>
                    {zh ? `${dept.subjects.length} 個科目` : `${dept.subjects.length} subjects`}
                    {ready && (zh ? `，對照 ${schools.length} 所大學，收錄 ${mine.length} 門開放課程` : `, compared across ${schools.length} universities, with ${mine.length} open courses`)}
                </p>
                {schools.length > 1 && (
                    <div className="he-filter" role="group" aria-label={zh ? '依學校篩選' : 'Filter by university'}>
                        <button type="button" className={!school ? 'is-active' : ''} aria-pressed={!school} onClick={() => setPicked('')}>{zh ? '全部學校' : 'All'}</button>
                        {schools.map(s => (
                            <button type="button" key={s.id} className={school === s.id ? 'is-active' : ''} aria-pressed={school === s.id} onClick={() => setPicked(s.id)}>
                                {zh ? s.short : s.enShort}{s.count > 0 && <small>{s.count}</small>}
                            </button>
                        ))}
                    </div>
                )}
            </header>

            {status === 'error' && <p className="he-notice" role="alert">{zh ? '課程索引載入失敗。請檢查網路後重新整理頁面。' : 'The course index did not load. Check your connection and refresh.'}</p>}

            {map && <StudyMap dept={dept} map={map} onPick={scrollTo} />}

            <div className={`he-dept-layout${map ? ' has-map' : ''}`}>
                <nav className="he-toc" aria-label={zh ? '本系科目' : 'Subjects'}>
                    {dept.subjects.map(s => (
                        <a key={s.id} href={`#${s.id}`} onClick={e => { e.preventDefault(); scrollTo(s.id); }}>
                            {zh ? s.zh : s.en}{ready && <small>{bySubject[s.id]?.length || 0}</small>}
                        </a>
                    ))}
                </nav>
                <div>
                    {dept.subjects.map(s => (
                        <Subject key={`${s.id}-${school}`} subject={s} deptId={deptId} info={map?.subjects[s.id]} tw={map?.tw} next={next[s.id] || []} courses={bySubject[s.id] || []} school={school} saved={saved} onToggle={toggle} ready={ready} />
                    ))}
                    {rest.length > 0 && (
                        <section className="he-subject">
                            <div className="he-subject__head"><h2>{zh ? '專題與其他課程' : 'Seminars and other courses'}</h2><span>{zh ? `${rest.length} 門` : rest.length}</span></div>
                            <ul className="he-courses">
                                {rest.map(c => <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={toggle} />)}
                            </ul>
                        </section>
                    )}
                </div>
            </div>
        </PageShell>
    );
}
