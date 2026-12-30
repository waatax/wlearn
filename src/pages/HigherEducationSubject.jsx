import StudySteps from '../components/higherEducation/StudySteps';
import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import Offerings from '../components/higherEducation/Offerings';
import Book from '../components/higherEducation/Book';
import Framework from '../components/higherEducation/Framework';
import { Handouts, LectureLink } from '../components/higherEducation/Lectures';
import NotFound from './NotFound';
import { COLLEGE_MAP, SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { REGIONS, SCHOOLS, SCHOOL_MAP, searchUrl } from '../data/higherEducation/schools';
import { useCourses, useCurriculum, useSavedCourses } from '../lib/useCourses';
import { useOcwData } from '../lib/useOcwData';
import { useUnitProgress } from '../lib/useUnitProgress';
import { useLanguage } from '../context/LanguageContext';

const COURSE_PREVIEW = 8;
const LECTURE_PREVIEW = 5;
const YEAR = { zh: { 1: '大一', 2: '大二', 3: '大三', 4: '大四' }, en: { 1: 'Year 1', 2: 'Year 2', 3: 'Year 3', 4: 'Year 4' } };
const KINDS = [
    ['v', '影片', 'Videos'],
    ['n', '講義', 'Lecture notes'],
    ['p', '作業與專題', 'Assignments'],
    ['e', '考試題', 'Exams'],
    ['r', '閱讀清單', 'Reading lists'],
    ['s', '課綱與進度', 'Syllabi'],
];
const bookSearch = (title, author) => `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(`${title} ${author || ''}`.trim())}`;
const subjectPath = (s) => `/higher-education/${s.dept.id}/${s.id}`;

// 有完整章節內容的單元：標題連到章節頁，列出小節與教材數量
function ChapterSummary({ unit, to, zh }) {
    const count = (kinds) => unit.l.filter(l => kinds.includes(l[3])).length;
    const [videos, notes] = [count('v'), unit.h?.length || count('ns')];
    return (
        <div className="he-unit__body">
            <h3><Link to={to}>{unit.t}</Link></h3>
            <p>{unit.c.q}</p>
            <p className="he-unit__outline">{unit.c.s.map(([title]) => <span key={title}>{title}</span>)}</p>
            <Link to={to} className="he-textlink">
                {zh ? '讀這一章' : 'Read chapter'}
                {(videos > 0 || notes > 0) && <small>{[videos && (zh ? `${videos} 段影片` : `${videos} videos`), notes && (zh ? `${notes} 份講義` : `${notes} notes`)].filter(Boolean).join(zh ? '、' : ', ')}</small>}
                <ArrowRight size={15} aria-hidden="true" />
            </Link>
        </div>
    );
}

function Unit({ unit, index, sources, done, onToggle, to, zh }) {
    const [open, setOpen] = useState(false);
    const extra = unit.l.length - LECTURE_PREVIEW;
    return (
        <li className={`he-unit${done ? ' is-done' : ''}`}>
            <button type="button" className="he-unit__no" onClick={onToggle} aria-pressed={done} aria-label={zh ? `${done ? '取消標記' : '標記為學完'}：${unit.t}` : `${done ? 'Mark as not done' : 'Mark as done'}: ${unit.t}`}>
                {done ? <Check size={16} aria-hidden="true" /> : index + 1}
            </button>
            {unit.c ? <ChapterSummary unit={unit} to={to} zh={zh} /> : <div className="he-unit__body">
                <h3>{unit.t}</h3>
                <p>{unit.d}</p>
                {unit.l.length > 0 && (
                    <ul>
                        {(open ? unit.l : unit.l.slice(0, LECTURE_PREVIEW)).map(l => <li key={l[1] + l[2]}><LectureLink lecture={l} sources={sources} zh={zh} /></li>)}
                    </ul>
                )}
                {extra > 0 && (
                    <button type="button" className="he-more" onClick={() => setOpen(!open)} aria-expanded={open}>
                        {open ? (zh ? '收合' : 'Show fewer') : (zh ? `再看 ${extra} 個講次` : `${extra} more lectures`)}
                    </button>
                )}
                {unit.h && (
                    <details className="he-unit__files">
                        <summary>{zh ? `講義與投影片原檔（${unit.h.length} 份）` : `Lecture notes and slides (${unit.h.length})`}</summary>
                        <Handouts files={unit.h} sources={sources} zh={zh} />
                    </details>
                )}
            </div>}
        </li>
    );
}

function Readings({ data, zh }) {
    const link = (title, author, url) => (
        <a href={url || bookSearch(title, author)} target="_blank" rel="noopener noreferrer">{title}</a>
    );
    return (
        <>
            {data.b.length > 0 && (
                <>
                    <h3 className="he-label">{zh ? '主要教科書' : 'Core textbooks'}</h3>
                    <ul className="he-books">
                        {data.b.map(([title, author]) => <li key={title}>{link(title, author)}<small>{author}</small></li>)}
                    </ul>
                </>
            )}
            {data.o.length > 0 && (
                <>
                    <h3 className="he-label">{zh ? '免費線上教科書' : 'Free online textbooks'}</h3>
                    <ul className="he-books is-free">
                        {data.o.map(([title, author, url]) => <li key={url}>{link(title, author, url)}<small>{author}</small></li>)}
                    </ul>
                </>
            )}
            {data.r.length > 0 && (
                <details className="he-fold">
                    <summary>{zh ? '各校課程指定的書' : 'Books assigned in these courses'}<small>{data.r.length}</small></summary>
                    <ul className="he-assigned">
                        {data.r.map(([full, title, source]) => (
                            <li key={full}>
                                {link(full, '', title ? bookSearch(title) : undefined)}
                                <small>{(zh ? SCHOOL_MAP[data.x[source][0]].short : SCHOOL_MAP[data.x[source][0]].enShort)}｜{data.x[source][1]}</small>
                            </li>
                        ))}
                    </ul>
                </details>
            )}
        </>
    );
}

function Materials({ data, zh }) {
    const kinds = KINDS.filter(([k]) => data.m[k]);
    const [picked, setPicked] = useState(null);
    const kind = data.m[picked] ? picked : kinds[0][0];
    return (
        <>
            <div className="he-filter" role="group" aria-label={zh ? '教材類型' : 'Material type'}>
                {kinds.map(([k, z, e]) => (
                    <button key={k} type="button" className={k === kind ? 'is-active' : ''} aria-pressed={k === kind} onClick={() => setPicked(k)}>
                        {zh ? z : e}<small>{data.m[k].length}</small>
                    </button>
                ))}
            </div>
            <ul className="he-courses he-materials">
                {data.m[kind].map(([source, url]) => {
                    const [school, course, , teacher, no] = data.x[source];
                    return (
                        <li key={url} className="he-course">
                            <span className="he-course__school">{zh ? SCHOOL_MAP[school].short : SCHOOL_MAP[school].enShort}</span>
                            <a href={url} target="_blank" rel="noopener noreferrer">
                                <span className="he-course__title">{course}</span>
                                {(no || teacher) && <span className="he-course__meta">{[no, teacher].filter(Boolean).join(' · ')}</span>}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

export default function HigherEducationSubject() {
    const { deptId, subjectId } = useParams();
    const { language } = useLanguage();
    const zh = language === 'zh';
    const subject = SUBJECT_MAP[subjectId];
    const valid = subject?.dept.id === deptId;
    const { data, status } = useOcwData(`subjects/${subjectId}`);
    const { map } = useCurriculum(deptId);
    const { courses, status: courseStatus } = useCourses();
    const { saved, toggle: toggleSaved } = useSavedCourses();
    const { done, toggle: toggleUnit } = useUnitProgress(subjectId);
    const [openFor, setOpenFor] = useState(null);
    const [regionFilter, setRegionFilter] = useState('all');

    const mine = useMemo(() => courses.filter(c => c.k.includes(subjectId)), [courses, subjectId]);
    const mineRegions = useMemo(() => {
        const counts = {};
        mine.forEach(c => {
            const r = SCHOOL_MAP[c.s]?.region;
            if (r) counts[r] = (counts[r] || 0) + 1;
        });
        return REGIONS.filter(r => counts[r.id]).map(r => ({ ...r, count: counts[r.id] }));
    }, [mine]);
    const filteredMine = useMemo(
        () => (regionFilter === 'all' ? mine : mine.filter(c => SCHOOL_MAP[c.s]?.region === regionFilter)),
        [mine, regionFilter]
    );
    const next = useMemo(() => (map ? Object.entries(map.subjects).filter(([, x]) => x.p?.includes(subjectId)).map(([id]) => id) : []), [map, subjectId]);

    if (!valid) return <NotFound />;
    const { dept } = subject;
    const college = COLLEGE_MAP[dept.college];
    const name = (x) => (zh ? x.zh : x.en);
    const info = map?.subjects[subjectId];
    const open = openFor === subjectId;
    const at = dept.subjects.findIndex(s => s.id === subjectId);
    const prev = dept.subjects[at - 1];
    const following = dept.subjects[at + 1];
    const covered = new Set(mine.map(c => c.s));
    const finished = data ? data.u.filter(u => done.includes(u.t)).length : 0;
    const nextChapterIdx = data?.u ? data.u.findIndex(u => u.c && !done.includes(u.t)) : -1;
    const firstChapterIdx = data?.u ? data.u.findIndex(u => u.c) : -1;
    const resumeIdx = nextChapterIdx >= 0 ? nextChapterIdx : firstChapterIdx;
    const links = (ids) => ids.filter(id => SUBJECT_MAP[id]).slice(0, 6).map(id => <Link key={id} to={subjectPath(SUBJECT_MAP[id])}>{name(SUBJECT_MAP[id])}</Link>);

    const hasBackground = data && (data.bg.length > 0 || (!zh && data.q.length > 0));
    const hasReadings = data && data.b.length + data.o.length + data.r.length > 0;
    const deep = data?.fw.length > 0;
    const hasMaterials = data && Object.keys(data.m).length > 0;
    const sections = [
        hasBackground && ['background', zh ? '背景介紹' : 'Background'],
        data?.fw.length > 0 && ['framework', zh ? '知識框架' : 'Framework'],
        data?.u.length > 0 && ['units', deep ? (zh ? '章節' : 'Chapters') : (zh ? '學習單元' : 'Units')],
        hasReadings && ['readings', zh ? '讀物' : 'Readings'],
        hasMaterials && ['materials', zh ? '學習教材' : 'Study materials'],
        info && Object.keys(info.c).length > 0 && ['offerings', zh ? '各校開課' : 'University courses'],
        ['courses', zh ? '開放課程' : 'Open courses'],
    ].filter(Boolean);

    return (
        <PageShell title={name(subject)} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: `/higher-education#${college.id}`, label: name(college) },
            { to: `/higher-education/${dept.id}`, label: name(dept) },
        ]}>
            <header className="he-subject-hero" style={{ '--college': college.color }}>
                <h1>{name(subject)}</h1>
                <p className="he-subject-hero__alt">{zh ? subject.en : subject.zh}</p>
                {info && (
                    <p className="he-facts">
                        {info.y && <span>{zh ? `通常在${YEAR.zh[info.y]}修` : `Usually ${YEAR.en[info.y]}`}</span>}
                        {info.r > 0 && <span>{zh ? `台灣 ${map.tw} 校中 ${info.r} 校必修` : `Required at ${info.r} of ${map.tw} universities in Taiwan`}</span>}
                        {info.p && <span>{zh ? '先修' : 'Take first'} {links(info.p)}</span>}
                        {next.length > 0 && <span>{zh ? '接著學' : 'Then'} {links(next)}</span>}
                    </p>
                )}
                <div className="he-subject-cta">
                    {resumeIdx >= 0 && (
                        <Link to={`${subjectPath(subject)}/${resumeIdx + 1}`} className="he-btn">
                            <span>{finished > 0 ? (zh ? `繼續讀第 ${resumeIdx + 1} 章` : `Continue Chapter ${resumeIdx + 1}`) : (zh ? '從第 1 章開始學' : 'Start Chapter 1')}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    )}
                    <Book subjectId={subject.id} zh={zh} />
                </div>
                {data?.u?.length > 0 && finished > 0 && (
                    <div className="he-progress-row" aria-label={zh ? '學習進度' : 'Study progress'}>
                        <progress value={finished} max={data.u.length} />
                        <span>{zh ? `已完成 ${finished} / ${data.u.length} 章 (${Math.round((finished / data.u.length) * 100)}%)` : `${finished} / ${data.u.length} chapters done`}</span>
                    </div>
                )}
            </header>
            <StudySteps key={subject.id} id={subject.id} zh={zh} />

            <div className="he-learn">
                <nav className="he-toc" aria-label={zh ? '本頁內容' : 'On this page'}>
                    {sections.map(([id, label]) => (
                        <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{label}</a>
                    ))}
                </nav>
                <div className="he-learn__main">
                    {status === 'error' && <p className="he-notice" role="alert">{zh ? '學習內容載入失敗。請檢查網路後重新整理頁面。' : 'Study notes did not load. Check your connection and refresh.'}</p>}

                    {hasBackground && (
                        <section id="background" className="he-block">
                            <h2>{zh ? '背景介紹' : 'Background'}</h2>
                            {!zh && data.q.map(([source, text]) => (
                                <p key={source} className="he-prose">{text}… <a href={data.x[source][2]} target="_blank" rel="noopener noreferrer">MIT OpenCourseWare</a></p>
                            ))}
                            {(zh || data.q.length === 0) && data.bg.map(p => <p key={p} className="he-prose" lang="zh-Hant">{p}</p>)}
                            {data.go.length > 0 && (
                                <div className="he-goals">
                                    <h3>{zh ? '學完後你能' : 'After this subject you can'}</h3>
                                    <ul lang="zh-Hant">{data.go.map(g => <li key={g}><Check size={16} aria-hidden="true" />{g}</li>)}</ul>
                                </div>
                            )}
                        </section>
                    )}

                    {deep && (
                        <section id="framework" className="he-block">
                            <h2>{zh ? '知識框架' : 'Knowledge framework'}</h2>
                            <Framework stages={data.fw} units={data.u} base={subjectPath(subject)} done={done} before={links(info?.p || [])} after={links(next)} zh={zh} />
                        </section>
                    )}

                    {data?.u.length > 0 && (
                        <section id="units" className="he-block">
                            <div className="he-block__head">
                                <h2>{deep ? (zh ? '章節' : 'Chapters') : (zh ? '學習單元' : 'Units')}</h2>
                                <span>{zh ? `已學完 ${finished} / ${data.u.length}` : `${finished} of ${data.u.length} done`}</span>
                            </div>
                            <p className="he-map__note">{zh ? '依各校課綱整理的學習順序，每個單元都接到不同學校的對應講次。' : 'A study order drawn from university syllabi, with matching lectures from different universities.'}</p>
                            <ol className="he-units">
                                {data.u.map((u, i) => <Unit key={u.t} unit={u} index={i} sources={data.x} to={`${subjectPath(subject)}/${i + 1}`} done={done.includes(u.t)} onToggle={() => toggleUnit(u.t)} zh={zh} />)}
                            </ol>
                        </section>
                    )}

                    {hasReadings && (
                        <section id="readings" className="he-block">
                            <h2>{zh ? '讀物' : 'Readings'}</h2>
                            <Readings data={data} zh={zh} />
                        </section>
                    )}

                    {hasMaterials && (
                        <section id="materials" className="he-block">
                            <h2>{zh ? '學習教材' : 'Study materials'}</h2>
                            <Materials key={subjectId} data={data} zh={zh} />
                        </section>
                    )}

                    {info && Object.keys(info.c).length > 0 && (
                        <section id="offerings" className="he-block">
                            <h2>{zh ? '各校怎麼開這門課' : 'How universities teach it'}</h2>
                            <Offerings key={subjectId} offered={info.c} zh={zh} />
                        </section>
                    )}

                    <section id="courses" className="he-block">
                        <h2>{zh ? `完整開放課程（${mine.length}）` : `Full open courses (${mine.length})`}</h2>
                        {mineRegions.length > 1 && (
                            <div className="he-filter" role="group" aria-label={zh ? '依地區篩選課程' : 'Filter courses by region'} style={{ marginBottom: '12px' }}>
                                <button type="button" className={regionFilter === 'all' ? 'is-active' : ''} aria-pressed={regionFilter === 'all'} onClick={() => setRegionFilter('all')}>
                                    {zh ? '全部地區' : 'All regions'}<small>{mine.length}</small>
                                </button>
                                {mineRegions.map(r => (
                                    <button key={r.id} type="button" className={regionFilter === r.id ? 'is-active' : ''} aria-pressed={regionFilter === r.id} onClick={() => setRegionFilter(r.id)}>
                                        {zh ? r.zh : r.en}<small>{r.count}</small>
                                    </button>
                                ))}
                            </div>
                        )}
                        {filteredMine.length > 0 && (
                            <ul className="he-courses">
                                {(open ? filteredMine : filteredMine.slice(0, COURSE_PREVIEW)).map(c => <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={toggleSaved} />)}
                            </ul>
                        )}
                        {filteredMine.length > COURSE_PREVIEW && (
                            <button type="button" className="he-more" onClick={() => setOpenFor(open ? null : subjectId)} aria-expanded={open}>
                                {open ? (zh ? '收合' : 'Show fewer') : (zh ? `顯示全部 ${filteredMine.length} 門` : `Show all ${filteredMine.length}`)}
                            </button>
                        )}
                        {courseStatus === 'ready' && mine.length === 0 && <p className="he-empty">{zh ? '目前沒有整門開放的課程，可以到各校搜尋。' : 'No full open course yet. Search the universities.'}</p>}
                        {courseStatus === 'ready' && (
                            <details className="he-fold">
                                <summary>{zh ? '到其他學校搜尋這一科' : 'Search other universities'}</summary>
                                <div className="he-chips">
                                    {SCHOOLS.filter(s => !covered.has(s.id)).map(s => (
                                        <a key={s.id} href={searchUrl(s, subject)} target="_blank" rel="noopener noreferrer" className="he-chip">
                                            <Search size={12} aria-hidden="true" />{zh ? s.short : s.enShort}
                                        </a>
                                    ))}
                                </div>
                            </details>
                        )}
                    </section>

                    <nav className="he-pager" aria-label={zh ? '前後科目' : 'Previous and next subject'}>
                        {prev ? <Link to={`/higher-education/${dept.id}/${prev.id}`}><ArrowLeft size={16} aria-hidden="true" /><span>{name(prev)}</span></Link> : <span />}
                        {following && <Link to={`/higher-education/${dept.id}/${following.id}`}><span>{name(following)}</span><ArrowRight size={16} aria-hidden="true" /></Link>}
                    </nav>
                </div>
            </div>
        </PageShell>
    );
}
