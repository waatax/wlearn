import React, { useMemo } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import CourseRow from '../components/higherEducation/CourseRow';
import StudyMap from '../components/higherEducation/StudyMap';
import NotFound from './NotFound';
import { COLLEGE_MAP, DEPARTMENT_MAP, SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';
import { useCourses, useCurriculum, useSavedCourses } from '../lib/useCourses';
import { useOcwData } from '../lib/useOcwData';
import { useLanguage } from '../context/LanguageContext';

const ORDER = Object.fromEntries(SCHOOLS.map((s, i) => [s.id, i]));
const EMPTY = {};

// 輪流取各校課程，讓不同學校都排得到前面
const interleave = (list) => {
    const groups = {};
    list.forEach(c => (groups[c.s] ||= []).push(c));
    const queues = Object.keys(groups).sort((a, b) => ORDER[a] - ORDER[b]).map(k => groups[k]);
    const out = [];
    for (let i = 0; out.length < list.length; i++) queues.forEach(g => g[i] && out.push(g[i]));
    return out;
};

export default function HigherEducationDept() {
    const { deptId } = useParams();
    const { hash } = useLocation();
    const { language } = useLanguage();
    const zh = language === 'zh';
    const name = (x) => (zh ? x.zh : x.en);
    const dept = DEPARTMENT_MAP[deptId];
    const { courses, status } = useCourses();
    const { map } = useCurriculum(deptId);
    const { data } = useOcwData('subjects/index');
    const { data: booksIndex } = useOcwData('books/index');
    const { saved, toggle } = useSavedCourses();
    const index = data || EMPTY;

    const mine = useMemo(() => courses.filter(c => c.d.includes(deptId)), [courses, deptId]);
    const count = useMemo(() => {
        const n = {};
        mine.forEach(c => c.k.forEach(k => { n[k] = (n[k] || 0) + 1; }));
        return n;
    }, [mine]);
    const rest = useMemo(() => interleave(mine.filter(c => !c.k.some(k => k.startsWith(`${deptId}-`)))), [mine, deptId]);

    if (!dept) return <NotFound />;
    // 舊網址用 #科目 id 定位，現在每個科目有自己的頁面
    const old = decodeURIComponent(hash.slice(1));
    if (SUBJECT_MAP[old]?.dept.id === deptId) return <Navigate to={`/higher-education/${deptId}/${old}`} replace />;
    const college = COLLEGE_MAP[dept.college];

    return (
        <PageShell title={name(dept)} crumbs={[
            { to: '/higher-education', label: zh ? '高等教育' : 'Higher Education' },
            { to: `/higher-education#${college.id}`, label: name(college) },
        ]}>
            <header className="he-dept-head" style={{ '--college': college.color }}>
                <h1>{name(dept)}</h1>
                <p>
                    {zh ? `${dept.subjects.length} 個科目` : `${dept.subjects.length} subjects`}
                    {status === 'ready' && (zh ? `，整合 ${mine.length} 門開放課程` : `, built from ${mine.length} open courses`)}
                </p>
            </header>

            {status === 'error' && <p className="he-notice" role="alert">{zh ? '課程索引載入失敗。請檢查網路後重新整理頁面。' : 'The course index did not load. Check your connection and refresh.'}</p>}

            {map && <StudyMap dept={dept} map={map} />}

            <section className="he-block" style={{ '--college': college.color }}>
                <h2>{zh ? '科目' : 'Subjects'}</h2>
                <ul className="he-subjects">
                    {dept.subjects.map(s => {
                        const [line, units, materials] = index[s.id] || [];
                        const bookPages = booksIndex?.[s.id]?.[0];
                        const offered = Object.keys(map?.subjects[s.id]?.c || EMPTY).length;
                        const facts = [
                            units && (zh ? `${units} 章` : `${units} chapters`),
                            bookPages && (zh ? `${bookPages} 頁免費教材 PDF` : `${bookPages}-page PDF textbook`),
                            materials && (zh ? `${materials} 份原檔教材` : `${materials} materials`),
                            offered > 0 && (zh ? `${offered} 校開課` : `taught at ${offered} universities`),
                            count[s.id] && (zh ? `${count[s.id]} 門開放課程` : `${count[s.id]} open courses`),
                        ].filter(Boolean);
                        return (
                            <li key={s.id}>
                                <Link to={`/higher-education/${deptId}/${s.id}`}>
                                    <span className="he-subjects__name">{name(s)}<small>{zh ? s.en : s.zh}</small></span>
                                    {zh && line && <span className="he-subjects__line">{line}</span>}
                                    <span className="he-subjects__facts">{facts.join(' · ')}</span>
                                    <ArrowRight size={18} aria-hidden="true" />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </section>

            {rest.length > 0 && (
                <details className="he-fold">
                    <summary>{zh ? '專題與其他課程' : 'Seminars and other courses'}<small>{rest.length}</small></summary>
                    <ul className="he-courses">
                        {rest.map(c => <CourseRow key={c.u} course={c} saved={saved.includes(c.u)} onToggle={toggle} />)}
                    </ul>
                </details>
            )}
        </PageShell>
    );
}
