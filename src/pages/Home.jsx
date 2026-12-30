import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Brain,
    CheckCircle2,
    Clock,
    Compass,
    Flame,
    Gift,
    GraduationCap,
    Languages,
    Search,
    Sparkles,
} from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import { COLLEGES, COLLEGE_MAP, DEPARTMENTS, SUBJECT_MAP } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';
import { LANGUAGES } from '../data/polyglot/languages';
import { COSMIC_REALMS } from '../lib/gamification';
import { useOcwData } from '../lib/useOcwData';
import { useCourses } from '../lib/useCourses';
import { useLanguage } from '../context/LanguageContext';
import { useGamification } from '../context/GamificationContext';
import { useReadingSettings } from '../context/ReadingSettingsContext';

const CURATED_SUBJECT_IDS = [
    'cheme-2',      // 化工熱力學
    'math-1',       // 微積分
    'cs-3',         // 演算法
    'cs-12',        // 機器學習
    'medicine-6',   // 內科與臨床醫學
    'economics-1',  // 經濟學原理
    'physics-3',    // 量子物理
    'pharmacy-6',   // 藥物分析
];

const HOT_CHIPS = [
    { zh: '化工熱力學', en: 'Thermodynamics', to: '/higher-education/cheme/cheme-2' },
    { zh: '線性代數', en: 'Linear Algebra', to: '/higher-education/math/math-2' },
    { zh: '演算法', en: 'Algorithms', to: '/higher-education/cs/cs-3' },
    { zh: '內科臨床推理', en: 'Internal Medicine', to: '/higher-education/medicine/medicine-6' },
    { zh: '說書熱門榜', en: 'Top Books', to: '/popular' },
    { zh: '日本語導覽', en: 'Japanese', to: '/polyglot/ja' },
    { zh: '費曼學習科學', en: 'Feynman Method', to: '/learning-science' },
];

function readUnitProgressMap() {
    try {
        return JSON.parse(localStorage.getItem('wlearn_unit_progress')) || {};
    } catch {
        return {};
    }
}

export default function Home() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { setIsSearchOpen, setIsTimerOpen } = useReadingSettings();
    const {
        state,
        levelInfo,
        isCheckedInToday,
        checkIn,
        claimDailyCapsule,
        trackExternalVisit,
    } = useGamification();

    const { data: booksIndex } = useOcwData('books/index');
    const { data: subjectsIndex } = useOcwData('subjects/index');
    const { courses } = useCourses();
    const [activeCollege, setActiveCollege] = useState('all');

    const subjectTotal = useMemo(
        () => DEPARTMENTS.reduce((sum, d) => sum + d.subjects.length, 0),
        []
    );

    const pdfStats = useMemo(() => {
        if (!booksIndex) return { books: subjectTotal, pages: 27278 };
        const entries = Object.values(booksIndex);
        return {
            books: entries.length,
            pages: entries.reduce((sum, item) => sum + (item?.[0] || 0), 0),
        };
    }, [booksIndex, subjectTotal]);

    // 計算個人已學完大學章節數與正在研讀的科目
    const { totalChaptersDone, activeSubjects } = useMemo(() => {
        const progressMap = readUnitProgressMap();
        let doneSum = 0;
        const inProgress = [];
        Object.entries(progressMap).forEach(([sid, list]) => {
            if (Array.isArray(list) && list.length > 0 && SUBJECT_MAP[sid]) {
                doneSum += list.length;
                const totalCh = subjectsIndex?.[sid]?.[1] || 7;
                inProgress.push({
                    subject: SUBJECT_MAP[sid],
                    doneCount: list.length,
                    totalCh,
                    pct: Math.min(100, Math.round((list.length / totalCh) * 100)),
                });
            }
        });
        inProgress.sort((a, b) => b.doneCount - a.doneCount);
        return { totalChaptersDone: doneSum, activeSubjects: inProgress.slice(0, 4) };
    }, [subjectsIndex]);

    const curatedLaunchpad = useMemo(() => {
        return CURATED_SUBJECT_IDS
            .map(id => SUBJECT_MAP[id])
            .filter(Boolean)
            .slice(0, activeSubjects.length > 0 ? Math.max(4, 8 - activeSubjects.length) : 8)
            .map(subj => ({
                subject: subj,
                pages: booksIndex?.[subj.id]?.[0] || 60,
                chapters: subjectsIndex?.[subj.id]?.[1] || 7,
                summary: subjectsIndex?.[subj.id]?.[0] || '',
            }));
    }, [booksIndex, subjectsIndex, activeSubjects.length]);

    const visibleColleges = useMemo(
        () => (activeCollege === 'all' ? COLLEGES : COLLEGES.filter(c => c.id === activeCollege)),
        [activeCollege]
    );

    const externalRealms = useMemo(
        () => COSMIC_REALMS.filter(r => r.url && r.url !== '#'),
        []
    );

    const titleText = zh ? levelInfo.title.zh : levelInfo.title.en;

    return (
        <PageShell title={zh ? '首頁' : 'Home'}>
            {/* 1. 博雅晨曦星象館主視覺（預設亮色清透溫潤、支援五色紙感切換） */}
            <section className="wl-cosmos-hero" aria-labelledby="home-hero-heading">
                <svg className="wl-cosmos-hero__constellation" viewBox="0 0 1200 520" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <circle cx="960" cy="240" r="190" stroke="var(--hero-orbit)" strokeWidth="1.2" strokeDasharray="5 7" />
                    <circle cx="960" cy="240" r="295" stroke="var(--hero-orbit)" strokeWidth="1" />
                    <ellipse cx="960" cy="240" rx="380" ry="155" transform="rotate(-16 960 240)" stroke="var(--hero-orbit-accent)" strokeWidth="1.1" />
                    <path d="M90 420 Q 380 290 680 350 T 1140 160" stroke="var(--hero-orbit)" strokeWidth="1" fill="none" />
                    <circle cx="812" cy="148" r="3.5" fill="var(--accent)" opacity="0.55" />
                    <circle cx="1075" cy="126" r="4" fill="var(--primary)" opacity="0.45" />
                    <circle cx="910" cy="392" r="3" fill="var(--primary)" opacity="0.4" />
                </svg>

                <div className="wl-cosmos-hero__grid">
                    <div>
                        <div className="wl-eyebrow">
                            <Sparkles size={13} aria-hidden="true" />
                            <span>{zh ? 'WELEARN 博雅知識宇宙 · 100% 開放深讀' : 'WELEARN SCHOLARLY OBSERVATORY'}</span>
                        </div>

                        <h1 id="home-hero-heading">
                            {zh ? '在清朗的知識星圖裡，深讀一門大學課或一本經典書' : 'Chart Your Mind Across World Courses, Books & Languages'}
                        </h1>

                        <p className="wl-cosmos-hero__lead">
                            {zh
                                ? `依 11 大學院與 ${DEPARTMENTS.length} 系所系統整合台灣與世界百大 ${SCHOOLS.length} 所名校開放課程，編撰 ${pdfStats.books} 本繁體中文大學教材與免費 PDF 講義，並串聯近 700 本說書影音、20 國語言地圖與認知學習科學。`
                                : `Explore ${SCHOOLS.length} top universities across 11 colleges and ${DEPARTMENTS.length} departments with ${pdfStats.books} complete textbooks, 700+ book summaries, 20 language guides, and cognitive learning science.`}
                        </p>

                        {/* 一鍵開啟全站星際檢索 */}
                        <button
                            type="button"
                            className="wl-hero-search"
                            onClick={() => setIsSearchOpen(true)}
                            aria-label={zh ? '開啟全站星際搜尋' : 'Open universal search'}
                        >
                            <Search size={18} color="var(--primary)" aria-hidden="true" />
                            <span>
                                {zh
                                    ? '搜尋 545 門大學教材、MIT/台大開放課程、700 本說書或思維模型...'
                                    : 'Search 545 textbooks, MIT/NTU courses, 700 books, or mental models...'}
                            </span>
                            <kbd>⌘K</kbd>
                        </button>

                        {/* 熱門捷徑膠囊 */}
                        <div className="wl-hero-hotchips">
                            <span style={{ fontWeight: 750 }}>{zh ? '熱門探索：' : 'Popular:'}</span>
                            {HOT_CHIPS.map(chip => (
                                <Link key={chip.to} to={chip.to} className="wl-hero-hotchip">
                                    {zh ? chip.zh : chip.en}
                                </Link>
                            ))}
                        </div>

                        <div className="wl-hero-ctas">
                            <Link to="/higher-education" className="wl-hero-btn wl-hero-btn--primary">
                                <GraduationCap size={17} aria-hidden="true" />
                                <span>{zh ? '探索高等教育教材館' : 'Explore Higher Education'}</span>
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                            <Link to="/library" className="wl-hero-btn wl-hero-btn--secondary">
                                <BookOpen size={16} aria-hidden="true" />
                                <span>{zh ? '進入說書大圖書館' : 'Open Book Codex'}</span>
                            </Link>
                            <Link to="/universe" className="wl-hero-btn wl-hero-btn--secondary">
                                <Compass size={16} aria-hidden="true" />
                                <span>{zh ? '知識宇宙全景星圖' : 'Multiverse Map'}</span>
                            </Link>
                        </div>
                    </div>

                    {/* 右側個人星航觀測艙 */}
                    <aside className="wl-observatory-pod" aria-label={zh ? '個人學習觀測艙' : 'Personal Learning Pod'}>
                        <div className="wl-observatory-pod__top">
                            <div>
                                <div style={{ fontSize: '11px', fontWeight: 750, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                                    {zh ? '個人星航護照' : 'SCHOLAR PASSPORT'}
                                </div>
                                <div style={{ fontSize: '1.08rem', fontWeight: 850, color: 'var(--text)', marginTop: '2px' }}>
                                    Lv.{levelInfo.level} · {titleText}
                                </div>
                            </div>
                            <span className="wl-observatory-pod__rank">{state.exp || 0} EXP</span>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '5px', fontWeight: 650 }}>
                                <span>{zh ? '距離下一階學者稱號' : 'Next scholar rank'}</span>
                                <span>{levelInfo.percentage}%</span>
                            </div>
                            <div className="wl-observatory-pod__bar">
                                <i style={{ width: `${levelInfo.percentage}%` }} />
                            </div>
                        </div>

                        <div className="wl-observatory-pod__metrics">
                            <div className="wl-observatory-pod__metric">
                                <strong>{totalChaptersDone}</strong>
                                <span>{zh ? '完讀章節' : 'Chapters'}</span>
                            </div>
                            <div className="wl-observatory-pod__metric">
                                <strong>{(state.readBooks || []).length}</strong>
                                <span>{zh ? '已讀典籍' : 'Books'}</span>
                            </div>
                            <div className="wl-observatory-pod__metric">
                                <strong>{state.streak || 0}</strong>
                                <span>{zh ? '連勝天數' : 'Streak'}</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                            <button
                                type="button"
                                onClick={isCheckedInToday ? claimDailyCapsule : checkIn}
                                className="wl-tool-btn"
                                style={{ justifyContent: 'center', height: '38px', fontWeight: 750, color: 'var(--primary)', borderColor: 'var(--border)' }}
                            >
                                {isCheckedInToday ? <Gift size={14} /> : <Flame size={14} color="var(--accent)" />}
                                <span>{isCheckedInToday ? (zh ? '領智慧錦囊' : 'Daily Seed') : (zh ? '今日簽到 +15' : 'Check-in')}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsTimerOpen(true)}
                                className="wl-tool-btn wl-tool-btn--flow"
                                style={{ justifyContent: 'center', height: '38px' }}
                            >
                                <Clock size={14} />
                                <span>{zh ? '啟動心流鐘' : 'Flow Timer'}</span>
                            </button>
                        </div>
                    </aside>
                </div>

                {/* 六維實時收錄規模列 */}
                <div className="wl-telemetry-strip" aria-label={zh ? '平台規模統計' : 'Platform metrics'}>
                    <div className="wl-telemetry-item">
                        <strong>{SCHOOLS.length}</strong>
                        <span>{zh ? '所台灣與世界百大名校' : 'World & Taiwan Universities'}</span>
                    </div>
                    <div className="wl-telemetry-item">
                        <strong>11 · {DEPARTMENTS.length}</strong>
                        <span>{zh ? '大學院與專業系所' : 'Colleges & Departments'}</span>
                    </div>
                    <div className="wl-telemetry-item">
                        <strong>{pdfStats.books} / {subjectTotal}</strong>
                        <span>{zh ? '本繁體中文完整教材' : 'Complete Textbooks (100%)'}</span>
                    </div>
                    <div className="wl-telemetry-item">
                        <strong>{pdfStats.pages.toLocaleString()}</strong>
                        <span>{zh ? '頁免費可列印 PDF 講義' : 'Free Printable PDF Pages'}</span>
                    </div>
                    <div className="wl-telemetry-item">
                        <strong>{(courses.length || 4941).toLocaleString()}</strong>
                        <span>{zh ? '門跨校開放課程索引' : 'Indexed Open Courses'}</span>
                    </div>
                    <div className="wl-telemetry-item">
                        <strong>700+ · {LANGUAGES.length}</strong>
                        <span>{zh ? '本經典說書與世界語言' : 'Book Summaries & Languages'}</span>
                    </div>
                </div>
            </section>

            {/* 2. 繼續學習（有紀錄時置頂）與跨校代表教材啟程 */}
            <section className="wl-section" aria-labelledby="launchpad-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{activeSubjects.length > 0 ? (zh ? 'CONTINUE YOUR JOURNEY' : 'CONTINUE LEARNING') : (zh ? 'FLAGSHIP OPEN TEXTBOOKS' : 'FLAGSHIP TEXTBOOKS')}</div>
                        <h2 id="launchpad-heading" className="wl-section__title">
                            {activeSubjects.length > 0
                                ? (zh ? '接續你的研讀進度與跨校名課精選' : 'Continue Reading & Flagship Textbooks')
                                : (zh ? '從最具代表性的跨校核心科目啟程' : 'Start with Flagship Cross-University Subjects')}
                        </h2>
                        <p className="wl-section__desc">
                            {zh
                                ? '每一門皆含引導問題、Python 量化實跑模型、公式推導、分步例題、常見誤解、學習檢核與完整 A4 PDF 講義。'
                                : 'Every subject features guiding questions, verified Python models, worked examples, active-recall quizzes, and an A4 PDF textbook.'}
                        </p>
                    </div>
                    <Link to="/higher-education" className="wl-section__more">
                        <span>{zh ? `瀏覽全部 ${subjectTotal} 門科目` : `View all ${subjectTotal} subjects`}</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="wl-continue-grid">
                    {activeSubjects.map(({ subject, doneCount, totalCh, pct }) => {
                        const col = COLLEGE_MAP[subject.dept.college];
                        return (
                            <Link
                                key={`cont-${subject.id}`}
                                to={`/higher-education/${subject.dept.id}/${subject.id}`}
                                className="wl-continue-card"
                            >
                                <div>
                                    <div className="wl-continue-card__meta">
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                            <CheckCircle2 size={13} />
                                            {zh ? '繼續研讀' : 'In Progress'} · {zh ? subject.dept.zh : subject.dept.en}
                                        </span>
                                        <span>{doneCount}/{totalCh} {zh ? '章' : 'ch'}</span>
                                    </div>
                                    <div className="wl-continue-card__title">{zh ? subject.zh : subject.en}</div>
                                    <div className="wl-continue-card__sub">{zh ? subject.en : subject.zh}</div>
                                </div>
                                <div>
                                    <div className="wl-progress-track" aria-hidden="true">
                                        <i style={{ width: `${pct}%`, background: col?.color || 'var(--primary)' }} />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}

                    {curatedLaunchpad.map(({ subject, pages, chapters, summary }) => {
                        const col = COLLEGE_MAP[subject.dept.college];
                        return (
                            <Link
                                key={subject.id}
                                to={`/higher-education/${subject.dept.id}/${subject.id}`}
                                className="wl-continue-card"
                            >
                                <div>
                                    <div className="wl-continue-card__meta" style={{ color: col?.color || 'var(--primary)' }}>
                                        <span>{zh ? subject.dept.zh : subject.dept.en}</span>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 650 }}>
                                            {chapters} {zh ? '章' : 'ch'} · {pages} {zh ? '頁 PDF' : 'p PDF'}
                                        </span>
                                    </div>
                                    <div className="wl-continue-card__title">{zh ? subject.zh : subject.en}</div>
                                    <div className="wl-continue-card__sub">
                                        {summary ? (summary.length > 52 ? `${summary.slice(0, 52)}…` : summary) : subject.en}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', fontWeight: 750, color: 'var(--primary)' }}>
                                    <span>{zh ? '進入章節與各校課表' : 'Open textbook & courses'}</span>
                                    <ArrowRight size={14} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* 3. 四大核心學習星系 Bento Grid */}
            <section className="wl-section" aria-labelledby="galaxies-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{zh ? 'FOUR PILLARS OF MASTERY' : 'FOUR PILLARS'}</div>
                        <h2 id="galaxies-heading" className="wl-section__title">
                            {zh ? '四大核心學習星系：從學院專業到博雅通才' : 'Four Interconnected Learning Galaxies'}
                        </h2>
                        <p className="wl-section__desc">
                            {zh
                                ? '以大學硬核學科打底、經典好書拓寬視野、世界語言打開疆界、認知科學升級學習效率。'
                                : 'Build rigorous academic depth, broad literary perspective, global linguistic reach, and scientific study habits.'}
                        </p>
                    </div>
                </div>

                <div className="wl-bento">
                    {/* 星系 1：高等教育 */}
                    <article className="wl-galaxy-card" style={{ '--galaxy-accent': '#235d40' }}>
                        <div>
                            <div className="wl-galaxy-card__head">
                                <div className="wl-galaxy-card__icon"><GraduationCap size={24} /></div>
                                <span className="wl-galaxy-card__badge">545 {zh ? '門完本教材' : 'Textbooks'} · 60 {zh ? '校' : 'Univs'}</span>
                            </div>
                            <h3>{zh ? '高等教育開放課程與教材館' : 'Higher Education & Open Textbooks'}</h3>
                            <p>
                                {zh
                                    ? '涵蓋台大、成大、交大、清大與 MIT、哈佛、柏克萊、加州理工、北大、新大等 60 所名校課程地圖，全數配備深度繁中章節、Python 驗證模型與 27,278 頁 PDF 講義。'
                                    : 'Compare curricula across MIT, Stanford, Berkeley, Caltech, NTU, NUS and more, paired with 545 complete Traditional Chinese textbooks and printable PDFs.'}
                            </p>
                        </div>
                        <div className="wl-galaxy-card__links">
                            <Link to="/higher-education" className="wl-galaxy-pill wl-galaxy-pill--primary">
                                {zh ? '系所與科目總覽' : 'All Departments'}<ArrowRight size={13} />
                            </Link>
                            <Link to="/higher-education/schools" className="wl-galaxy-pill">{zh ? '60 所頂尖大學' : '60 Universities'}</Link>
                            <Link to="/higher-education/saved" className="wl-galaxy-pill">{zh ? '已收藏課程' : 'Saved Courses'}</Link>
                        </div>
                    </article>

                    {/* 星系 2：說書大圖書館 */}
                    <article className="wl-galaxy-card" style={{ '--galaxy-accent': '#b45309' }}>
                        <div>
                            <div className="wl-galaxy-card__head">
                                <div className="wl-galaxy-card__icon"><BookOpen size={24} /></div>
                                <span className="wl-galaxy-card__badge">700+ {zh ? '本雙語說書' : 'Book Summaries'}</span>
                            </div>
                            <h3>{zh ? 'WeLearn 說書大圖書館' : 'Book Summary & Codex Library'}</h3>
                            <p>
                                {zh
                                    ? '精選心理學、投資決策、商業策略、科技哲學與個人成長暢銷名著，結合中英雙語影音導讀、認知雷達圖、金句摘錄與個人研讀筆記系統。'
                                    : 'Nearly 700 curated non-fiction classics with bilingual video summaries, cognitive radar profiles, key takeaways, and personal study notes.'}
                            </p>
                        </div>
                        <div className="wl-galaxy-card__links">
                            <Link to="/library" className="wl-galaxy-pill wl-galaxy-pill--primary">
                                {zh ? '進入說書圖書館' : 'Browse Library'}<ArrowRight size={13} />
                            </Link>
                            <Link to="/popular" className="wl-galaxy-pill">{zh ? '熱門觀看榜單' : 'Popular'}</Link>
                            <Link to="/authors" className="wl-galaxy-pill">{zh ? '全球名家圖鑑' : 'Authors'}</Link>
                            <Link to="/trends" className="wl-galaxy-pill">{zh ? '趨勢分析' : 'Trends'}</Link>
                        </div>
                    </article>

                    {/* 星系 3：多語世界 */}
                    <article className="wl-galaxy-card" style={{ '--galaxy-accent': '#0f766e' }}>
                        <div>
                            <div className="wl-galaxy-card__head">
                                <div className="wl-galaxy-card__icon"><Languages size={24} /></div>
                                <span className="wl-galaxy-card__badge">20 {zh ? '國語言' : 'Languages'} · CLDR {zh ? '地圖' : 'Atlas'}</span>
                            </div>
                            <h3>{zh ? '多語世界地圖與語言科學' : 'Polyglot World Atlas & Linguistics'}</h3>
                            <p>
                                {zh
                                    ? '以互動世界地圖探索各國官方與通用語言人口比例，掌握英、日、韓、德、法、西、越、印、台語等 20 種語言的發音示範、語序特徵與高效習得方法。'
                                    : 'Interactive world map of language demographics, hands-on pronunciation & grammar guides for 20 languages, FSI benchmarks, and evidence-based acquisition methods.'}
                            </p>
                        </div>
                        <div className="wl-galaxy-card__links">
                            <Link to="/polyglot" className="wl-galaxy-pill wl-galaxy-pill--primary">
                                {zh ? '開啟世界語言地圖' : 'World Language Map'}<ArrowRight size={13} />
                            </Link>
                            <Link to="/polyglot/methods" className="wl-galaxy-pill">{zh ? '語言習得方法' : 'Methods'}</Link>
                            <Link to="/polyglot/knowledge" className="wl-galaxy-pill">{zh ? '語言運作原理' : 'Linguistics'}</Link>
                        </div>
                    </article>

                    {/* 星系 4：學習科學與思維模型 */}
                    <article className="wl-galaxy-card" style={{ '--galaxy-accent': '#6d28d9' }}>
                        <div>
                            <div className="wl-galaxy-card__head">
                                <div className="wl-galaxy-card__icon"><Brain size={24} /></div>
                                <span className="wl-galaxy-card__badge">16 {zh ? '幅互動圖表' : 'Interactive Diagrams'} · 100+ {zh ? '模型' : 'Models'}</span>
                            </div>
                            <h3>{zh ? '學習科學與多元思維模型格柵' : 'Science of Learning & Mental Models'}</h3>
                            <p>
                                {zh
                                    ? '從神經科學專注／發散雙模式、間隔重複、主動提取、費曼四步法到查理·蒙格跨學科思維模型格柵，先鍛造「如何學會任何學問」的元能力。'
                                    : 'Master spaced repetition, active recall, cognitive load management, Feynman technique, and Charlie Munger’s multidisciplinary latticework of mental models.'}
                            </p>
                        </div>
                        <div className="wl-galaxy-card__links">
                            <Link to="/learning-science" className="wl-galaxy-pill wl-galaxy-pill--primary">
                                {zh ? '探索學習科學框架' : 'Learning Science'}<ArrowRight size={13} />
                            </Link>
                            <Link to="/quests" className="wl-galaxy-pill">{zh ? '修行任務與徽章' : 'Quests & Badges'}</Link>
                            <Link to="/profile" className="wl-galaxy-pill">{zh ? '學者護照與備份' : 'Scholar Passport'}</Link>
                        </div>
                    </article>
                </div>
            </section>

            {/* 4. 十一大學院與 72 系所互動星圖索引 */}
            <section className="wl-section" aria-labelledby="colleges-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{zh ? 'UNIVERSITY CURRICULUM ATLAS' : 'CURRICULUM ATLAS'}</div>
                        <h2 id="colleges-heading" className="wl-section__title">
                            {zh ? `依 11 大學院與 ${DEPARTMENTS.length} 系所展開系統化學習` : `Browse by 11 Colleges & ${DEPARTMENTS.length} University Departments`}
                        </h2>
                        <p className="wl-section__desc">
                            {zh
                                ? '點擊任一學院篩選，或直接進入系所查看修課地圖、各校開課比較與完整教材。'
                                : 'Filter by college or jump straight into any department’s prerequisite map, university offerings, and textbooks.'}
                        </p>
                    </div>
                    <Link to="/higher-education/schools" className="wl-section__more">
                        <span>{zh ? `依 ${SCHOOLS.length} 所名校瀏覽` : `Browse ${SCHOOLS.length} Universities`}</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="wl-college-tabs" role="tablist" aria-label={zh ? '學院篩選' : 'Filter by college'}>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeCollege === 'all'}
                        className={`wl-college-tab${activeCollege === 'all' ? ' is-active' : ''}`}
                        onClick={() => setActiveCollege('all')}
                    >
                        <span>{zh ? `全部學院 (${DEPARTMENTS.length})` : `All Colleges (${DEPARTMENTS.length})`}</span>
                    </button>
                    {COLLEGES.map(col => (
                        <button
                            key={col.id}
                            type="button"
                            role="tab"
                            aria-selected={activeCollege === col.id}
                            className={`wl-college-tab${activeCollege === col.id ? ' is-active' : ''}`}
                            onClick={() => setActiveCollege(col.id)}
                        >
                            <span className="wl-college-dot" style={{ '--dot': col.color }} aria-hidden="true" />
                            <span>{zh ? col.zh : col.en}</span>
                        </button>
                    ))}
                </div>

                {visibleColleges.map(col => {
                    const depts = DEPARTMENTS.filter(d => d.college === col.id);
                    return (
                        <div key={col.id} className="he-college" style={{ '--college': col.color, marginTop: activeCollege === 'all' ? '28px' : '12px' }}>
                            <h2>
                                <Link to={`/higher-education#${col.id}`} style={{ textDecoration: 'none' }}>
                                    {zh ? col.zh : col.en}
                                </Link>
                            </h2>
                            <div className="he-depts">
                                {depts.map(d => (
                                    <Link key={d.id} to={`/higher-education/${d.id}`} className="he-dept">
                                        <span className="he-dept__name">{zh ? d.zh : d.en}</span>
                                        <span className="he-dept__subjects">
                                            {d.subjects.slice(0, 4).map(s => (zh ? s.zh : s.en)).join(zh ? '、' : ', ')}
                                        </span>
                                        <span className="he-dept__count">
                                            {zh ? `${d.subjects.length} 本完整教材` : `${d.subjects.length} full textbooks`}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* 5. 跨文明姊妹星域傳送門 */}
            <section className="wl-section" aria-labelledby="realms-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{zh ? 'CROSS-CIVILIZATION MULTIVERSE' : 'SISTER REALMS'}</div>
                        <h2 id="realms-heading" className="wl-section__title">
                            {zh ? '跨越文明維度的姊妹知識星域' : 'Explore the Extended Civilizational Realms'}
                        </h2>
                        <p className="wl-section__desc">
                            {zh
                                ? '延伸探索聖經靈修、軟體系統架構、華夏古典文史、越南與印尼語文文化專站。'
                                : 'Venture into sister sanctuaries covering Biblical wisdom, software architecture, Chinese classics, Vietnamese, and Indonesian.'}
                        </p>
                    </div>
                    <Link to="/universe" className="wl-section__more">
                        <span>{zh ? '查看六大星域綜效矩陣' : 'Open Multiverse Matrix'}</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="wl-realms-strip">
                    {externalRealms.map(realm => (
                        <button
                            key={realm.id}
                            type="button"
                            className="wl-realm-mini"
                            style={{ '--realm-color': realm.color }}
                            onClick={() => {
                                trackExternalVisit(realm.id);
                                window.open(realm.url, '_blank', 'noopener,noreferrer');
                            }}
                        >
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{
                                        fontSize: '11px',
                                        fontWeight: 800,
                                        color: realm.color,
                                        background: 'var(--surface-subtle)',
                                        padding: '2px 8px',
                                        borderRadius: '999px',
                                        border: '1px solid var(--border-light)'
                                    }}>
                                        {realm.badge}
                                    </span>
                                    <ArrowUpRight size={15} color={realm.color} />
                                </div>
                                <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>
                                    {zh ? realm.name.zh : realm.name.en}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                                    {zh ? realm.subtitle.zh : realm.subtitle.en}
                                </div>
                            </div>
                            <div style={{ fontSize: '11.5px', fontWeight: 750, color: realm.color }}>
                                {zh ? `前往探索 (+${realm.expReward} EXP)` : `Visit (+${realm.expReward} EXP)`}
                            </div>
                        </button>
                    ))}
                </div>
            </section>
        </PageShell>
    );
}
