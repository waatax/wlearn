import React from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    BookMarked,
    BookOpen,
    Brain,
    Compass,
    Globe,
    GraduationCap,
    Languages,
    Layers,
    Palmtree,
    Scroll,
    Sparkles,
} from 'lucide-react';
import PageShell from '../components/higherEducation/PageShell';
import { COSMIC_REALMS } from '../lib/gamification';
import { useGamification } from '../context/GamificationContext';
import { useLanguage } from '../context/LanguageContext';
import { DEPARTMENTS } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';

const REALM_ICONS = {
    BookMarked,
    Layers,
    Scroll,
    Compass,
    Palmtree,
    BookOpen,
};

const POLYMATH_TRACKS = [
    {
        id: 'ai-compute',
        badge: 'TRACK 01 · 數理與智能',
        color: '#235d40',
        zh: 'AI 與計算科學底層通才星軌',
        en: 'AI & Computational Foundations Track',
        descZh: '從微積分與線性代數的幾何直覺出發，貫通演算法複雜度、機器學習統計推論與第一性原理思維。',
        descEn: 'From calculus and linear algebra to algorithmic complexity, statistical ML, and first-principles thinking.',
        steps: [
            { zh: '1. 微積分', en: '1. Calculus', to: '/higher-education/math/math-1' },
            { zh: '2. 線性代數', en: '2. Linear Algebra', to: '/higher-education/math/math-2' },
            { zh: '3. 演算法', en: '3. Algorithms', to: '/higher-education/cs/cs-3' },
            { zh: '4. 機器學習', en: '4. Machine Learning', to: '/higher-education/cs/cs-12' },
            { zh: '5. 認知學習科學', en: '5. Learning Science', to: '/learning-science' },
        ],
    },
    {
        id: 'biomed-clinical',
        badge: 'TRACK 02 · 生命與醫藥',
        color: '#0f766e',
        zh: '生醫分子與臨床實證決策星軌',
        en: 'Biomedical & Evidence-Based Medicine Track',
        descZh: '串聯生化代謝、藥理機制、藥物分析確效與臨床貝氏診斷推理，建立嚴謹的生命科學決策觀。',
        descEn: 'Connect biochemistry, pharmacology, pharmaceutical analysis, and Bayesian clinical reasoning.',
        steps: [
            { zh: '1. 生物化學', en: '1. Biochemistry', to: '/higher-education/biochem/biochem-1' },
            { zh: '2. 結構生物學', en: '2. Structural Biology', to: '/higher-education/biochem/biochem-5' },
            { zh: '3. 臨床藥學與調劑', en: '3. Clinical Pharmacy', to: '/higher-education/pharmacy/pharmacy-3' },
            { zh: '4. 藥物分析', en: '4. Pharmaceutical Analysis', to: '/higher-education/pharmacy/pharmacy-6' },
            { zh: '5. 內科與臨床推理', en: '5. Internal Medicine', to: '/higher-education/medicine/medicine-6' },
        ],
    },
    {
        id: 'econ-strategy',
        badge: 'TRACK 03 · 經濟與決策',
        color: '#b45309',
        zh: '經濟、財務審計與商業戰略星軌',
        en: 'Economics, Finance & Strategic Decision Track',
        descZh: '以個體／總體經濟學為骨幹，結合中級會計、審計風險模型與說書庫百本商業行為決策經典。',
        descEn: 'Pair economic theory and financial auditing with behavioral decision classics from the Book Codex.',
        steps: [
            { zh: '1. 經濟學原理', en: '1. Economics', to: '/higher-education/economics/economics-1' },
            { zh: '2. 中級會計學', en: '2. Intermediate Accounting', to: '/higher-education/accounting/accounting-3' },
            { zh: '3. 審計學', en: '3. Auditing', to: '/higher-education/accounting/accounting-6' },
            { zh: '4. 說書商業經典', en: '4. Business Codex', to: '/library' },
            { zh: '5. 熱門思想榜單', en: '5. Top Summaries', to: '/popular' },
        ],
    },
    {
        id: 'energy-earth',
        badge: 'TRACK 04 · 物理與永續',
        color: '#6d28d9',
        zh: '熱力學、半導體製程與永續建築星軌',
        en: 'Thermodynamics, Semiconductors & Sustainability Track',
        descZh: '由物理與化工熱力學定律出發，延伸至奈米半導體製程、環境控制綠建築與宇宙學宏觀尺度。',
        descEn: 'Bridge thermodynamics, semiconductor manufacturing, sustainable architecture, and cosmology.',
        steps: [
            { zh: '1. 化工熱力學', en: '1. Thermodynamics', to: '/higher-education/cheme/cheme-2' },
            { zh: '2. 半導體製程', en: '2. Semiconductor Mfg', to: '/higher-education/cheme/cheme-14' },
            { zh: '3. 環境控制與綠建築', en: '3. Green Architecture', to: '/higher-education/architecture/architecture-6' },
            { zh: '4. 宇宙學與重力', en: '4. Cosmology', to: '/higher-education/astronomy/astronomy-3' },
            { zh: '5. 多語世界文化', en: '5. World Languages', to: '/polyglot' },
        ],
    },
];

const EVOLUTION_STAGES = [
    {
        step: 'STAGE 01',
        title: { zh: '單點深耕（T 型豎軸）', en: 'Singular Depth' },
        desc: { zh: '在單一大學系所或專業領域建立紮實根基，掌握第一性原理、數學推導與底層技術細節。', en: 'Master single-domain fundamentals, derivations, and vertical competence.' },
        color: '#0284c7',
    },
    {
        step: 'STAGE 02',
        title: { zh: '雙域穿透（結構類比）', en: 'Dual Penetration' },
        desc: { zh: '跨足相鄰或互補學科（如熱力學遇上資訊熵、醫學遇上貝氏統計），觸發高階結構遷移。', en: 'Bridge adjacent disciplines to recognize deep structural isomorphisms.' },
        color: '#235d40',
    },
    {
        step: 'STAGE 03',
        title: { zh: '格柵成網（多元模型）', en: 'Latticework Mesh' },
        desc: { zh: '融合自然科學、工程系統、心理經濟、語言學與古典文史的 100+ 核心模型，構築蒙格心智格柵。', en: 'Weave 100+ multidisciplinary mental models into an interlocking decision mesh.' },
        color: '#6d28d9',
    },
    {
        step: 'STAGE 04',
        title: { zh: '全息融通（博雅通才）', en: 'Holistic Polymath' },
        desc: { zh: '破除學科藩籬，面對真實世界高度不確定問題時，能自由調度跨文明智慧推導出高槓桿解方。', en: 'Synthesize civilizational wisdom effortlessly to navigate complex real-world problems.' },
        color: '#c47424',
    },
];

const MATRIX_ROWS = [
    { name: '高等教育教材館 (545 門)', civil: '全球百大現代學術體系', model: '公理推導、量化建模、實證檢驗與系統設計', app: '科學研發、臨床醫藥、工程實作與專業深造', score: '★★★★★ (5.0)' },
    { name: 'WeLearn 說書大圖書館', civil: '現代商業與個體認知成長', model: '費曼學習閉環、不對稱風險、刻意練習與習慣迴路', app: '商業決策、職場進階、投資思維與認知升級', score: '★★★★★ (5.0)' },
    { name: '多語世界與語言科學', civil: '跨國界人類語言演化圖譜', model: '可理解輸入、語系同源遷移、語序與音韻對比', app: '跨國協作、原典直讀、多語旅遊與文化同理', score: '★★★★★ (4.9)' },
    { name: '聖經靈修 (Bibilia)', civil: '希伯來信仰與千年倫理根基', model: '盟約精神、恩典意識、謙卑自省與終極關懷', app: '心靈安頓、倫理錨定、逆境韌性與僕人領導', score: '★★★★★ (5.0)' },
    { name: '系統架構 (Arch Citadel)', civil: '數位分散式系統與工程公理', model: '高內聚低耦合、抽象屏障、狀態機與容錯解耦', app: '大型軟體架構、組織治理、複雜流程自動化', score: '★★★★☆ (4.8)' },
    { name: '古典文史 (LitC) & 東協語文', civil: '華夏三千年文史與東南亞脈動', model: '歷史興衰週期、經世致用、跨文化高語境協作', app: '戰略格局判斷、人文素養、新南向跨國拓展', score: '★★★★☆ (4.7)' },
];

export default function Universe() {
    const { state, trackExternalVisit } = useGamification();
    const { language } = useLanguage();
    const zh = language === 'zh';

    const subjectTotal = DEPARTMENTS.reduce((sum, d) => sum + d.subjects.length, 0);

    const handleVisitRealm = (realm) => {
        if (realm.url && realm.url !== '#') {
            trackExternalVisit(realm.id);
            window.open(realm.url, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <PageShell
            title={zh ? '知識宇宙星圖' : 'Knowledge Multiverse'}
            crumbs={[{ to: '/', label: zh ? '首頁' : 'Home' }]}
        >
            {/* 1. 亮色清透星象主視覺 */}
            <section className="wl-cosmos-hero" aria-labelledby="universe-hero-title">
                <svg className="wl-cosmos-hero__constellation" viewBox="0 0 1200 420" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <circle cx="980" cy="210" r="165" stroke="var(--hero-orbit)" strokeWidth="1.2" strokeDasharray="4 6" />
                    <circle cx="980" cy="210" r="260" stroke="var(--hero-orbit)" strokeWidth="1" />
                    <ellipse cx="980" cy="210" rx="340" ry="130" transform="rotate(-14 980 210)" stroke="var(--hero-orbit-accent)" strokeWidth="1.1" />
                    <circle cx="840" cy="135" r="3.5" fill="var(--accent)" opacity="0.55" />
                    <circle cx="1090" cy="115" r="4" fill="var(--primary)" opacity="0.45" />
                </svg>

                <div style={{ position: 'relative', zIndex: 2, maxWidth: '780px' }}>
                    <div className="wl-eyebrow">
                        <Sparkles size={13} aria-hidden="true" />
                        <span>{zh ? 'THE WELEARN MULTIVERSE ATLAS · 跨學科與跨文明星圖' : 'THE WELEARN MULTIVERSE ATLAS'}</span>
                    </div>
                    <h1 id="universe-hero-title">
                        {zh ? '跨越學科藩籬與文明維度的知識宇宙星系' : 'The Cross-Disciplinary & Cross-Civilization Knowledge Universe'}
                    </h1>
                    <p className="wl-cosmos-hero__lead">
                        {zh
                            ? `真正的博雅學習不是孤立背誦單一課本，而是將 ${SCHOOLS.length} 所名校的 ${subjectTotal} 門硬核科學教材、700+ 本當代思維好書、20 國世界語言與六大文明智慧星域交織成一張立體心智格柵。`
                            : `Weave ${subjectTotal} university textbooks across ${SCHOOLS.length} top institutions, 700+ book summaries, 20 world languages, and 6 civilizational realms into one living mental latticework.`}
                    </p>
                    <div className="wl-hero-ctas">
                        <Link to="/learning-science" className="wl-hero-btn wl-hero-btn--primary">
                            <Brain size={16} aria-hidden="true" />
                            <span>{zh ? '先掌握學習科學與思維格柵' : 'Explore Science of Learning'}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <Link to="/higher-education" className="wl-hero-btn wl-hero-btn--secondary">
                            <GraduationCap size={16} aria-hidden="true" />
                            <span>{zh ? `瀏覽 ${subjectTotal} 門大學教材` : `Browse ${subjectTotal} Textbooks`}</span>
                        </Link>
                        <Link to="/polyglot" className="wl-hero-btn wl-hero-btn--secondary">
                            <Languages size={16} aria-hidden="true" />
                            <span>{zh ? '開啟 20 國語言地圖' : 'World Language Map'}</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. 四條跨學科博雅通關星軌 */}
            <section className="wl-section" aria-labelledby="tracks-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{zh ? 'INTERDISCIPLINARY LEARNING TRACKS' : 'CURATED TRACKS'}</div>
                        <h2 id="tracks-heading" className="wl-section__title">
                            {zh ? '四條跨學科主題星軌：把大學教材與經典說書串成體系' : 'Four Cross-Disciplinary Mastery Tracks'}
                        </h2>
                        <p className="wl-section__desc">
                            {zh ? '點擊任一節點即可直接進入對應的完整繁中大學教材或主題館。' : 'Click any node to jump straight into the full textbook or domain hub.'}
                        </p>
                    </div>
                </div>

                <div className="wl-bento">
                    {POLYMATH_TRACKS.map(track => (
                        <article key={track.id} className="wl-galaxy-card" style={{ '--galaxy-accent': track.color }}>
                            <div>
                                <div className="wl-galaxy-card__head">
                                    <span className="wl-galaxy-card__badge" style={{ color: track.color, fontWeight: 800 }}>
                                        {track.badge}
                                    </span>
                                    <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 650 }}>
                                        {track.steps.length} {zh ? '站貫通' : 'Milestones'}
                                    </span>
                                </div>
                                <h3>{zh ? track.zh : track.en}</h3>
                                <p>{zh ? track.descZh : track.descEn}</p>
                            </div>
                            <div className="wl-galaxy-card__links">
                                {track.steps.map(step => (
                                    <Link key={step.to + step.zh} to={step.to} className="wl-galaxy-pill">
                                        <span>{zh ? step.zh : step.en}</span>
                                    </Link>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* 3. 六大跨文明智慧星域 */}
            <section className="wl-section" aria-labelledby="cosmic-realms-heading">
                <div className="wl-section__head">
                    <div>
                        <div className="wl-section__kicker">{zh ? 'THE 6 CIVILIZATIONAL REALMS' : '6 COSMIC REALMS'}</div>
                        <h2 id="cosmic-realms-heading" className="wl-section__title">
                            {zh ? '六大跨文明智慧星域：靈性、工程、文史、東協與當代思維' : 'Six Civilizational Knowledge Realms'}
                        </h2>
                        <p className="wl-section__desc">
                            {zh ? '每次跨星域探索皆會記錄於你的學者護照並累積經驗值。' : 'Every cross-realm exploration is logged in your Scholar Passport with EXP rewards.'}
                        </p>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 330px), 1fr))',
                    gap: '18px'
                }}>
                    {COSMIC_REALMS.map((realm) => {
                        const IconComponent = REALM_ICONS[realm.icon] || Globe;
                        const visitCount = realm.id === 'welearn'
                            ? (state.readBooks || []).length
                            : (state.externalVisits?.[realm.id] || 0);
                        const isInternal = realm.id === 'welearn';

                        return (
                            <article
                                key={realm.id}
                                className="wl-galaxy-card"
                                style={{ '--galaxy-accent': realm.color }}
                            >
                                <div>
                                    <div className="wl-galaxy-card__head" style={{ marginBottom: '8px' }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '15px',
                                            background: realm.gradient,
                                            display: 'grid',
                                            placeItems: 'center',
                                            color: '#ffffff',
                                            boxShadow: `0 8px 18px -6px ${realm.color}55`
                                        }}>
                                            <IconComponent size={25} />
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                            <span className="wl-galaxy-card__badge" style={{ color: realm.color }}>
                                                {realm.badge}
                                            </span>
                                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 650 }}>
                                                {zh ? `已探索 ${visitCount} 次` : `Explored ${visitCount}×`}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 style={{ marginBottom: '4px' }}>{zh ? realm.name.zh : realm.name.en}</h3>
                                    <div style={{ fontSize: '12px', fontWeight: 700, color: realm.color, marginBottom: '10px' }}>
                                        {zh ? realm.subtitle.zh : realm.subtitle.en}
                                    </div>
                                    <p style={{ marginBottom: '14px' }}>
                                        {zh ? realm.description.zh : realm.description.en}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        {realm.tags.slice(0, 4).map((tag) => (
                                            <span key={tag} style={{
                                                fontSize: '11px',
                                                color: 'var(--text-secondary)',
                                                background: 'var(--surface-tinted)',
                                                border: '1px solid var(--border-light)',
                                                padding: '2px 8px',
                                                borderRadius: '6px',
                                                fontWeight: 600
                                            }}>
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    {isInternal ? (
                                        <Link
                                            to="/library"
                                            className="wl-hero-btn wl-hero-btn--primary"
                                            style={{ width: '100%', justifyContent: 'center' }}
                                        >
                                            <BookOpen size={16} />
                                            <span>{zh ? '進入說書大圖書館 (700+ 典籍)' : 'Open 700+ Book Library'}</span>
                                        </Link>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => handleVisitRealm(realm)}
                                            className="wl-hero-btn"
                                            style={{
                                                width: '100%',
                                                justifyContent: 'center',
                                                background: realm.gradient,
                                                color: '#ffffff',
                                                boxShadow: `0 6px 16px -6px ${realm.color}66`,
                                            }}
                                        >
                                            <span>{zh ? `前往探索站點 (+${realm.expReward} EXP)` : `Visit Sanctuary (+${realm.expReward} EXP)`}</span>
                                            <ArrowUpRight size={16} />
                                        </button>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* 4. 跨界通才 4 階段演化天梯 */}
            <section className="wl-section" aria-labelledby="polymath-ladder-heading">
                <div className="wl-surface-card" style={{ padding: '28px' }}>
                    <div className="wl-section__head" style={{ marginBottom: '20px' }}>
                        <div>
                            <div className="wl-section__kicker">EVOLUTION ROADMAP</div>
                            <h2 id="polymath-ladder-heading" className="wl-section__title">
                                {zh ? '跨界通才 4 階段演化天梯' : 'Polymath 4-Stage Progression Roadmap'}
                            </h2>
                            <p className="wl-section__desc">
                                {zh ? '從單一科系的專業深度，升維至查理·蒙格多元思維模型格柵的博雅境界。' : 'Ascend from single-major specialization to multidisciplinary latticework mastery.'}
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
                        {EVOLUTION_STAGES.map((st) => (
                            <div
                                key={st.step}
                                style={{
                                    background: 'var(--surface-tinted)',
                                    borderRadius: '14px',
                                    padding: '18px',
                                    border: '1px solid var(--border)',
                                    borderTop: `3px solid ${st.color}`,
                                }}
                            >
                                <div style={{ fontSize: '10.5px', fontWeight: 850, color: st.color, letterSpacing: '0.06em', marginBottom: '6px' }}>
                                    {st.step}
                                </div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 850, color: 'var(--text)', margin: '0 0 8px' }}>
                                    {st.title[language] || st.title.zh}
                                </h3>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                    {st.desc[language] || st.desc.zh}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. 知識宇宙星域文明底蘊與跨界綜效矩陣表 */}
            <section className="wl-section" aria-labelledby="matrix-heading">
                <div className="wl-surface-card wl-theme-surface" style={{ padding: '28px' }}>
                    <div className="wl-section__head" style={{ marginBottom: '18px' }}>
                        <div>
                            <div className="wl-section__kicker">CIVILIZATIONAL SYNERGY MATRIX</div>
                            <h2 id="matrix-heading" className="wl-section__title">
                                {zh ? '知識宇宙星域底蘊與跨界綜效矩陣' : 'Multiverse Domains & Synergy Matrix'}
                            </h2>
                            <p className="wl-section__desc">
                                {zh ? '科學實證、工程架構、商業認知、語言文化與人文靈性的交匯總覽。' : 'Comparative overview across academic science, engineering, literature, languages, and philosophy.'}
                            </p>
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                        <table style={{ width: '100%', minWidth: '740px', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: 'var(--surface-subtle)', borderBottom: '2px solid var(--border)' }}>
                                    <th style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--text)' }}>{zh ? '星域領域' : 'Domain'}</th>
                                    <th style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--text)' }}>{zh ? '文明維度' : 'Dimension'}</th>
                                    <th style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--primary)' }}>{zh ? '核心心智模型' : 'Core Models'}</th>
                                    <th style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--text)' }}>{zh ? '實戰應用場景' : 'Applications'}</th>
                                    <th style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--accent)' }}>{zh ? '跨界穿透力' : 'Synergy'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MATRIX_ROWS.map((row, idx) => (
                                    <tr
                                        key={row.name}
                                        style={{
                                            borderBottom: '1px solid var(--border-light)',
                                            background: idx % 2 === 0 ? 'var(--card-bg)' : 'var(--surface-tinted)',
                                        }}
                                    >
                                        <td style={{ padding: '12px 14px', fontWeight: 800, color: 'var(--text)' }}>{row.name}</td>
                                        <td style={{ padding: '12px 14px', color: 'var(--text-secondary)' }}>{row.civil}</td>
                                        <td style={{ padding: '12px 14px', color: 'var(--primary)', fontWeight: 700 }}>{row.model}</td>
                                        <td style={{ padding: '12px 14px', color: 'var(--text-secondary)' }}>{row.app}</td>
                                        <td style={{ padding: '12px 14px', color: 'var(--accent)', fontWeight: 800, whiteSpace: 'nowrap' }}>{row.score}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </PageShell>
    );
}
