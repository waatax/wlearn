import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import CollegeUnits from '../components/higherEducation/CollegeUnits';
import OrgChart from '../components/higherEducation/OrgChart';
import NotFound from './NotFound';
import { DEPARTMENTS, DEPARTMENT_MAP } from '../data/higherEducation/taxonomy';
import { REGIONS, SCHOOLS, SCHOOL_MAP } from '../data/higherEducation/schools';
import { useCourses, useSavedCourses } from '../lib/useCourses';
import { useOcwData } from '../lib/useOcwData';
import { useLanguage } from '../context/LanguageContext';

const asset = (file) => `${import.meta.env.BASE_URL}ocw/schools/img/${file}`;

// 沒有學院編制、以領域分組的學校（colleges 為 0）只列院系總數
const summary = (founded, colleges, units, zh) => (zh
    ? [`${founded} 年創立`, colleges > 0 && `${colleges} 個學院`, units > colleges && `${units} 個${colleges ? '系所' : '院系'}`]
    : [`Founded ${founded}`, colleges > 0 && `${colleges} colleges`, units > colleges && `${units} departments`]
).filter(Boolean).join(zh ? '，' : ', ');

// 校徽；沒有可自由使用的圖檔時，以校名簡稱代替
function Emblem({ school, has, className = '' }) {
    return (
        <span className={`he-emblem ${className} ${has ? '' : 'is-text'}`} aria-hidden="true">
            {has ? <img src={`${import.meta.env.BASE_URL}ocw/schools/emblem/${school.id}.webp`} alt="" loading="lazy" /> : <b>{school.short.match(/^[A-Z]+/)?.[0] || school.short.slice(0, 2)}</b>}
        </span>
    );
}

export function SchoolList() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { data } = useOcwData('schools/index');

    return (
        <PageShell title={zh ? '大學' : 'Universities'} crumbs={[{ to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' }]}>
            <header className="he-dept-head">
                <h1>{zh ? '認識大學' : 'Get to know the universities'}</h1>
                <p>{zh ? `${SCHOOLS.length} 所大學的背景、組織架構、學院與系所。` : `Background, structure, colleges and departments of ${SCHOOLS.length} universities.`}</p>
            </header>
            <nav className="he-regions" aria-label={zh ? '地區' : 'Regions'}>
                {REGIONS.map(r => <a key={r.id} href={`#${r.id}`} className="he-chip">{zh ? r.zh : r.en}<small>{SCHOOLS.filter(s => s.region === r.id).length}</small></a>)}
            </nav>
            {REGIONS.map(r => (
                <section key={r.id} id={r.id} className="he-college">
                    <h2>{zh ? r.zh : r.en}</h2>
                    <div className="he-schools">
                        {SCHOOLS.filter(s => s.region === r.id).map(s => {
                            const [head, founded, photo, colleges, units, emblem] = data?.[s.id] || [];
                            return (
                                <Link key={s.id} to={`/higher-education/schools/${s.id}`} className="he-school">
                                    {photo
                                        ? <img src={asset(photo.replace('.webp', '-s.webp'))} alt="" loading="lazy" width="480" height="270" />
                                        : <span className="he-school__blank" aria-hidden="true">{zh ? s.short : s.enShort}</span>}
                                    {(photo || emblem === 1) && <Emblem school={s} has={emblem} className="he-school__emblem" />}
                                    <span className="he-school__body">
                                        <span className="he-school__name">{zh ? s.zh : s.en}</span>
                                        {zh && head && <span className="he-school__head">{head}</span>}
                                        {founded && <span className="he-school__facts">{summary(founded, colleges, units, zh)}</span>}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            ))}
        </PageShell>
    );
}

function Photo({ photo: [file, caption, author, license, licenseUrl, source], className = '', eager = false }) {
    return (
        <figure className={`he-photo ${className}`}>
            <img src={asset(file)} alt={caption} loading={eager ? 'eager' : 'lazy'} />
            <figcaption>
                {caption}
                <span>
                    <a href={source} target="_blank" rel="noopener noreferrer">{author || 'Wikimedia Commons'}</a>
                    {licenseUrl ? <a href={licenseUrl} target="_blank" rel="noopener noreferrer">{license}</a> : license}
                </span>
            </figcaption>
        </figure>
    );
}

function OpenCourses({ school, zh }) {
    const { courses } = useCourses();
    const { saved, toggle } = useSavedCourses();
    // 每門課只列在主要系所（d 的第一個）底下，避免重複
    const groups = useMemo(() => {
        const m = {};
        courses.filter(c => c.s === school.id).forEach(c => (m[c.d[0] || 'other'] ||= []).push(c));
        return [...DEPARTMENTS.filter(d => m[d.id]).map(d => [d.id, m[d.id]]), ...(m.other ? [['other', m.other]] : [])];
    }, [courses, school.id]);
    if (!groups.length && !school.portals.length && !school.catalog) return null;

    return (
        <section id="courses" className="he-block">
            <h2>{zh ? '課程資源' : 'Courses'}</h2>
            <div className="he-chips">
                {[...school.portals, ...(school.catalog ? [{ label: zh ? '課程目錄' : 'Course catalog', url: school.catalog }] : [])].map(p => (
                    <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="he-chip is-strong">{p.label}<ExternalLink size={12} aria-hidden="true" /></a>
                ))}
            </div>
            {groups.map(([id, list]) => (
                <details key={id} className="he-fold">
                    <summary>{id === 'other' ? (zh ? '其他與跨領域' : 'Other and interdisciplinary') : (zh ? DEPARTMENT_MAP[id].zh : DEPARTMENT_MAP[id].en)}<small>{list.length}</small></summary>
                    <ul className="he-courses">
                        {list.map(c => <CourseRow key={c.u} course={c} hideSchool saved={saved.includes(c.u)} onToggle={toggle} />)}
                    </ul>
                </details>
            ))}
        </section>
    );
}

function Profile({ info, zh }) {
    const [, ...photos] = info.i;
    return (
        <>
            <section id="about" className="he-block">
                <h2>{zh ? '背景介紹' : 'Background'}</h2>
                {info.p.map(p => <p key={p} className="he-prose">{p}</p>)}
                {info.h.length > 0 && (
                    <dl className="he-traits">
                        {info.h.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                    </dl>
                )}
            </section>
            {info.t.length > 0 && (
                <section id="history" className="he-block">
                    <h2>{zh ? '沿革' : 'History'}</h2>
                    <ol className="he-years">{info.t.map(([y, e]) => <li key={y + e}><time>{y}</time><span>{e}</span></li>)}</ol>
                </section>
            )}
            <section id="structure" className="he-block">
                <h2>{zh ? '組織架構' : 'Structure'}</h2>
                <OrgChart govern={info.v} colleges={info.f} attached={info.r} grouped={!!info.g} />
            </section>
            <section id="units" className="he-block">
                <h2>{zh ? '學院與系所' : 'Colleges and departments'}</h2>
                {info.ck && <p className="he-checked">{zh ? `依學校官網核對，${info.ck.replace('-', ' 年 ')} 月` : `Checked against the official website, ${info.ck}`}</p>}
                <CollegeUnits colleges={info.f} extra={info.x} />
            </section>
            {(info.c || photos.length > 0) && (
                <section id="campus" className="he-block">
                    <h2>{zh ? '校園' : 'Campus'}</h2>
                    {info.c && <p className="he-prose">{info.c}</p>}
                    {info.co && (
                        <a className="he-textlink" href={`https://www.openstreetmap.org/?mlat=${info.co[0]}&mlon=${info.co[1]}#map=15/${info.co[0]}/${info.co[1]}`} target="_blank" rel="noopener noreferrer">
                            <MapPin size={15} aria-hidden="true" />{zh ? '在地圖上看校園' : 'See the campus on a map'}
                        </a>
                    )}
                    {photos.length > 0 && <div className="he-gallery">{photos.map(p => <Photo key={p[0]} photo={p} />)}</div>}
                </section>
            )}
        </>
    );
}

export function SchoolDetail() {
    const { schoolId } = useParams();
    const school = SCHOOL_MAP[schoolId];
    return school ? <SchoolPage key={schoolId} school={school} /> : <NotFound />;
}

function SchoolPage({ school }) {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { data: info, status } = useOcwData(`schools/${school.id}`);
    const units = info ? info.f.reduce((n, c) => n + c[2].length, 0) : 0;
    const facts = info ? [
        [zh ? '創立' : 'Founded', info.est && (zh ? `${info.est} 年` : info.est)],
        [zh ? '類型' : 'Type', info.type],
        [zh ? '所在地' : 'Location', info.loc],
        [zh ? '學生' : 'Students', info.stu && `${info.stu[0].toLocaleString()}${zh ? ' 人' : ''}${info.stu[1] && (zh ? `（${info.stu[1]}）` : ` (${info.stu[1]})`)}`],
        [zh ? '校訓' : 'Motto', info.m],
        [zh ? '學院' : 'Colleges', !info.g && info.f.length],
        [info.g ? (zh ? '院系' : 'Schools and departments') : (zh ? '系所' : 'Departments'), units > info.f.length && units],
    ].filter(([, v]) => v) : [];
    const nav = [['about', '背景', 'About'], ['history', '沿革', 'History'], ['structure', '組織', 'Structure'], ['units', '系所', 'Departments'], ['campus', '校園', 'Campus'], ['courses', '課程', 'Courses']];

    return (
        <PageShell title={zh ? school.zh : school.en} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: '/higher-education/schools', label: zh ? '大學' : 'Universities' },
        ]}>
            <header className="he-school-hero">
                <div>
                    {info && <Emblem school={school} has={!!info.e} className="is-large" />}
                    <h1>{zh ? school.zh : school.en}</h1>
                    <p className="he-subject-hero__alt">{zh ? school.en : school.zh}</p>
                    {info?.head && <p className="he-school-hero__line">{info.head}</p>}
                    {info?.web && <a className="he-textlink" href={info.web} target="_blank" rel="noopener noreferrer">{zh ? '學校官網' : 'Official website'}<ExternalLink size={14} aria-hidden="true" /></a>}
                </div>
                {info?.i[0] && <Photo photo={info.i[0]} eager />}
            </header>
            {facts.length > 0 && <dl className="he-keyfacts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            <div className="he-learn">
                <nav className="he-toc" aria-label={zh ? '本頁內容' : 'On this page'}>
                    {nav.map(([id, a, b]) => <a key={id} href={`#${id}`}>{zh ? a : b}</a>)}
                </nav>
                <div className="he-learn__main is-wide">
                    {status === 'error' && <p className="he-notice">{zh ? '學校介紹載入失敗，請重新整理。' : 'Could not load the profile. Please refresh.'}</p>}
                    {info && <Profile info={info} zh={zh} />}
                    <OpenCourses school={school} zh={zh} />
                    {info?.s.length > 0 && (
                        <footer className="he-sources">
                            <h2>{zh ? '資料來源' : 'Sources'}</h2>
                            <ul>{info.s.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
                            {info.e && (
                                <p>
                                    {zh ? '校徽：' : 'Emblem: '}<a href={info.e[0]} target="_blank" rel="noopener noreferrer">{info.e[2] || 'Wikimedia Commons'}</a>{zh ? `，${info.e[1]}。校徽為各校所有，僅作識別用途。` : `, ${info.e[1]}. Emblems belong to the universities and are shown for identification only.`}
                                </p>
                            )}
                            <p>{zh ? '系所與學制會逐年調整，報名或選課前請以學校公告為準。' : 'Departments change over time; check the official site before applying.'}</p>
                        </footer>
                    )}
                </div>
            </div>
        </PageShell>
    );
}

export function SavedCourses() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { courses, status } = useCourses();
    const { saved, toggle } = useSavedCourses();
    const list = courses.filter(c => saved.includes(c.u));

    return (
        <PageShell title={zh ? '已存課程' : 'Saved courses'} crumbs={[{ to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' }]}>
            <header className="he-dept-head">
                <h1>{zh ? '已存課程' : 'Saved courses'}</h1>
                <p>{zh ? '存在這台裝置的瀏覽器裡。' : 'Kept in this browser only.'}</p>
            </header>
            {status === 'ready' && list.length === 0 ? (
                <p className="he-empty">
                    {zh ? '還沒有儲存課程。在課程右側按書籤圖示，就會出現在這裡。' : 'Nothing saved yet. Use the bookmark button next to a course.'}{' '}
                    <Link to="/higher-education">{zh ? '瀏覽系所' : 'Browse departments'}</Link>
                </p>
            ) : (
                <ul className="he-courses">{list.map(c => <CourseRow key={c.u} course={c} saved onToggle={toggle} />)}</ul>
            )}
        </PageShell>
    );
}
