import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import NotFound from './NotFound';
import { DEPARTMENTS, DEPARTMENT_MAP } from '../data/higherEducation/taxonomy';
import { REGIONS, SCHOOLS, SCHOOL_MAP } from '../data/higherEducation/schools';
import { useCourses, useSavedCourses } from '../lib/useCourses';
import { useLanguage } from '../context/LanguageContext';

const Portals = ({ school }) => (
    <div className="he-chips">
        {school.portals.map(p => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="he-chip is-strong">
                {p.label}<ExternalLink size={12} aria-hidden="true" />
            </a>
        ))}
    </div>
);

export function SchoolList() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { courses } = useCourses();
    const count = useMemo(() => {
        const n = {};
        courses.forEach(c => { n[c.s] = (n[c.s] || 0) + 1; });
        return n;
    }, [courses]);

    return (
        <PageShell title={zh ? '大學' : 'Universities'} crumbs={[{ to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' }]}>
            <header className="he-dept-head"><h1>{zh ? '收錄的大學' : 'Universities'}</h1></header>
            {REGIONS.map(r => (
                <section key={r.id} className="he-college">
                    <h2>{zh ? r.zh : r.en}</h2>
                    <div className="he-depts">
                        {SCHOOLS.filter(s => s.region === r.id).map(s => (
                            <Link key={s.id} to={`/higher-education/schools/${s.id}`} className="he-dept">
                                <span className="he-dept__name">{zh ? s.zh : s.en}</span>
                                <span className="he-dept__subjects">{s.portals.map(p => p.label).join(zh ? '、' : ', ')}</span>
                                <span className="he-dept__count">{count[s.id] ? (zh ? `${count[s.id]} 門課` : `${count[s.id]} courses`) : (zh ? '可查課程與搜尋' : 'Catalog and search')}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}
        </PageShell>
    );
}

export function SchoolDetail() {
    const { schoolId } = useParams();
    const { language } = useLanguage();
    const zh = language === 'zh';
    const school = SCHOOL_MAP[schoolId];
    const { courses, status } = useCourses();
    const { saved, toggle } = useSavedCourses();

    // 每門課只列在主要系所（d 的第一個）底下，避免重複
    const groups = useMemo(() => {
        const m = {};
        courses.filter(c => c.s === schoolId).forEach(c => (m[c.d[0] || 'other'] ||= []).push(c));
        return [...DEPARTMENTS.filter(d => m[d.id]).map(d => [d.id, m[d.id]]), ...(m.other ? [['other', m.other]] : [])];
    }, [courses, schoolId]);

    if (!school) return <NotFound />;
    const total = groups.reduce((n, [, l]) => n + l.length, 0);

    return (
        <PageShell title={zh ? school.zh : school.en} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: '/higher-education/schools', label: zh ? '大學' : 'Universities' },
        ]}>
            <header className="he-dept-head">
                <h1>{zh ? school.zh : school.en}</h1>
                {total > 0 && <p>{zh ? `${groups.length} 個系所，${total} 門開放課程` : `${total} open courses in ${groups.length} departments`}</p>}
                <Portals school={school} />
            </header>
            {status === 'ready' && total === 0 && (
                <p className="he-empty">{zh ? '這所學校還沒有收錄個別課程，請從上方的官方入口瀏覽。' : 'No individual courses indexed yet. Browse the official portal above.'}</p>
            )}
            {groups.map(([id, list]) => (
                <details key={id} className="he-fold" open={groups.length <= 6}>
                    <summary>{id === 'other' ? (zh ? '其他與跨領域' : 'Other and interdisciplinary') : (zh ? DEPARTMENT_MAP[id].zh : DEPARTMENT_MAP[id].en)}<small>{list.length}</small></summary>
                    <ul className="he-courses">
                        {list.map(c => <CourseRow key={c.u} course={c} hideSchool saved={saved.includes(c.u)} onToggle={toggle} />)}
                    </ul>
                </details>
            ))}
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
