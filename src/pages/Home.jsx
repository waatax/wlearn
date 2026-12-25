import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import { COLLEGES, DEPARTMENTS } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';
import { NAV_SECTIONS, label } from '../lib/navigation';
import { useLanguage } from '../context/LanguageContext';

const ABOUT = {
    polyglot: { zh: '世界語言地圖、20 種語言介紹、學習方法與語言知識。', en: 'A world language map, 20 language guides, methods and how languages work.' },
    library: { zh: '近 600 本書的說書影音、作者介紹與研讀筆記。', en: 'Nearly 600 books with video summaries, author profiles and notes.' },
    science: { zh: '記憶、專注、思維模型與有效的讀書方法。', en: 'Memory, focus, mental models and study methods that work.' },
    universe: { zh: '聖經、系統架構、文史、越南語與印尼語等姊妹站。', en: 'Sister sites on scripture, architecture, classics, Vietnamese and Indonesian.' },
    me: { zh: '每日任務、閱讀進度與成就紀錄。', en: 'Daily quests, reading progress and achievements.' },
};

export default function Home() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const others = NAV_SECTIONS.filter(s => ABOUT[s.id]);

    return (
        <PageShell title={zh ? '首頁' : 'Home'}>
            <section className="he-hero he-hero--home">
                <h1>{zh ? '從一門課或一本書開始學' : 'Start with a course or a book'}</h1>
                <p>
                    {zh
                        ? `高等教育依系所與科目整理 ${SCHOOLS.length} 所大學，例如化學工程的熱力學：各校怎麼開課、該先修什麼、有哪些開放課程可以學。`
                        : `Higher Education covers ${SCHOOLS.length} universities by department and subject: how each one teaches it, what to take first, and which open courses you can study.`}
                </p>
                <div className="he-hero__actions">
                    <Link to="/higher-education" className="he-btn">{zh ? '瀏覽開放課程' : 'Browse open courses'}<ArrowRight size={16} /></Link>
                    <Link to="/library" className="he-btn is-quiet">{zh ? '進入說書庫' : 'Open the book library'}</Link>
                </div>
            </section>

            <section className="he-college">
                <h2>{zh ? '依學院找系所' : 'Find a department'}</h2>
                <dl className="he-directory">
                    {COLLEGES.map(c => (
                        <div key={c.id} style={{ '--college': c.color }}>
                            <dt><Link to={`/higher-education#${c.id}`}>{zh ? c.zh : c.en}</Link></dt>
                            <dd>
                                {DEPARTMENTS.filter(d => d.college === c.id).map(d => (
                                    <Link key={d.id} to={`/higher-education/${d.id}`}>{zh ? d.zh : d.en}</Link>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="he-college">
                <h2>{zh ? '其他學習區' : 'More to learn'}</h2>
                <div className="he-depts">
                    {others.map(s => {
                        const Icon = s.icon;
                        return (
                            <Link key={s.id} to={s.path} className="he-dept">
                                <span className="he-dept__name"><Icon size={17} aria-hidden="true" />{label(s, language)}</span>
                                <span className="he-dept__subjects">{ABOUT[s.id][language] || ABOUT[s.id].zh}</span>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </PageShell>
    );
}
