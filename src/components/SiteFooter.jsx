import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Compass, Search, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { THEME_MODES, useReadingSettings } from '../context/ReadingSettingsContext';
import { useGamification } from '../context/GamificationContext';
import { COSMIC_REALMS } from '../lib/gamification';
import { DEPARTMENTS } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';

export default function SiteFooter() {
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { settings, setTheme, setIsSearchOpen, setIsTimerOpen } = useReadingSettings();
    const { openModal, trackExternalVisit } = useGamification() || {};

    const subjectCount = DEPARTMENTS.reduce((sum, d) => sum + d.subjects.length, 0);
    const externalRealms = COSMIC_REALMS.filter(r => r.url && r.url !== '#');

    const handleRealm = (realm) => {
        trackExternalVisit?.(realm.id);
        window.open(realm.url, '_blank', 'noopener,noreferrer');
    };

    return (
        <footer className="wl-footer" role="contentinfo">
            <div className="wl-footer__inner">
                <div className="wl-footer__grid">
                    {/* Brand & Reading Theme Switcher */}
                    <div>
                        <Link to="/" className="wl-brand" style={{ marginBottom: '12px' }}>
                            <div className="wl-brand__emblem" aria-hidden="true">
                                <Compass size={19} />
                            </div>
                            <div>
                                <div className="wl-brand__title">WeLearn {zh ? '知識宇宙' : 'Knowledge Universe'}</div>
                                <div className="wl-brand__sub">{zh ? '博雅星象館 · 終身深度研讀' : 'Scholarly Observatory · Lifelong Mastery'}</div>
                            </div>
                        </Link>
                        <p style={{ fontSize: '13px', lineHeight: 1.68, margin: '10px 0 12px', color: 'var(--text-secondary)' }}>
                            {zh
                                ? `串聯全球 ${SCHOOLS.length} 所頂尖大學開放課程、${subjectCount} 本繁體中文完整大學教材、近 700 本經典說書影音、20 國語言地圖與認知學習科學。`
                                : `Uniting ${SCHOOLS.length} world universities, ${subjectCount} full textbooks, 700+ book summaries, 20 language guides, and cognitive learning science.`}
                        </p>
                        <div style={{ fontSize: '11.5px', fontWeight: 750, color: 'var(--text-muted)' }}>
                            {zh ? '五種護眼閱讀紙張一鍵切換：' : 'Reading Paper Themes:'}
                        </div>
                        <div className="wl-footer__swatches" role="group" aria-label={zh ? '閱讀主題切換' : 'Reading themes'}>
                            {Object.values(THEME_MODES).map(mode => (
                                <button
                                    key={mode.id}
                                    type="button"
                                    onClick={() => setTheme(mode.id)}
                                    className={`wl-swatch${settings.theme === mode.id ? ' is-active' : ''}`}
                                    aria-pressed={settings.theme === mode.id}
                                >
                                    <i style={{ background: mode.previewColor }} aria-hidden="true" />
                                    <span>{zh ? mode.nameZh.split(' ')[0] : mode.nameEn}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Column 1: Core Learning Galaxies */}
                    <div>
                        <h4>{zh ? '四大核心學習星系' : 'Core Galaxies'}</h4>
                        <ul>
                            <li><Link to="/higher-education">{zh ? `高等教育（${subjectCount} 門完整教材）` : `Higher Education (${subjectCount} Textbooks)`}</Link></li>
                            <li><Link to="/higher-education/schools">{zh ? `世界與台灣 ${SCHOOLS.length} 所名校` : `${SCHOOLS.length} Top Universities`}</Link></li>
                            <li><Link to="/library">{zh ? '說書大圖書館（700+ 書籍）' : 'Book Summary Codex (700+)'}</Link></li>
                            <li><Link to="/polyglot">{zh ? '多語世界地圖（20 種語言）' : 'Polyglot World Map (20 Languages)'}</Link></li>
                            <li><Link to="/learning-science">{zh ? '學習科學與多元思維模型' : 'Science of Learning & Mental Models'}</Link></li>
                        </ul>
                    </div>

                    {/* Column 2: Discovery & Personal Hub */}
                    <div>
                        <h4>{zh ? '探索與學者修行' : 'Explore & Mastery'}</h4>
                        <ul>
                            <li><Link to="/universe">{zh ? '知識宇宙全景星圖' : 'Multiverse Star Map'}</Link></li>
                            <li><Link to="/popular">{zh ? '雙語說書熱門榜單' : 'Popular Summaries'}</Link></li>
                            <li><Link to="/authors">{zh ? '全球思想名家圖鑑' : 'World Thinkers & Authors'}</Link></li>
                            <li><Link to="/quests">{zh ? '每日修行任務與成就徽章' : 'Daily Quests & Badges'}</Link></li>
                            <li><Link to="/profile">{zh ? '學者護照、筆記匯出與備份' : 'Scholar Passport & Notes Backup'}</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Sister Realms & Quick Tools */}
                    <div>
                        <h4>{zh ? '跨文明星域與快捷樞紐' : 'Sister Realms & Tools'}</h4>
                        <ul>
                            {externalRealms.map(realm => (
                                <li key={realm.id}>
                                    <button type="button" className="wl-footer__link-btn" onClick={() => handleRealm(realm)}>
                                        <span>{zh ? realm.name.zh : realm.name.en}</span>
                                        <ArrowUpRight size={13} aria-hidden="true" />
                                    </button>
                                </li>
                            ))}
                            <li style={{ paddingTop: '6px' }}>
                                <button type="button" className="wl-footer__link-btn" onClick={() => setIsSearchOpen(true)}>
                                    <Search size={13} aria-hidden="true" />
                                    <span>{zh ? '全站星際檢索 (Ctrl/⌘ + K)' : 'Universal Search (⌘K)'}</span>
                                </button>
                            </li>
                            <li>
                                <button type="button" className="wl-footer__link-btn" onClick={() => setIsTimerOpen(true)}>
                                    <Clock size={13} aria-hidden="true" />
                                    <span>{zh ? '沉浸心流番茄鐘' : 'Deep Flow Timer'}</span>
                                </button>
                            </li>
                            {openModal && (
                                <li>
                                    <button type="button" className="wl-footer__link-btn" onClick={() => openModal('random_discovery')}>
                                        <Sparkles size={13} aria-hidden="true" />
                                        <span>{zh ? '星際隨機漫遊靈感' : 'Serendipity Discovery'}</span>
                                    </button>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="wl-footer__bottom">
                    <span>
                        {zh
                            ? 'WeLearn 知識宇宙 · 開放教材小節依原授權 CC BY-NC-SA 4.0 釋出，臨床醫藥獸醫教材僅供學術研讀參考。'
                            : 'WeLearn Knowledge Universe · Adapted OCW notes shared under CC BY-NC-SA 4.0. Clinical materials are for educational study only.'}
                    </span>
                    <span>11 {zh ? '大學院' : 'Colleges'} · {DEPARTMENTS.length} {zh ? '系所' : 'Depts'} · {subjectCount} {zh ? '本教材' : 'Books'} · 27,278 {zh ? '頁講義' : 'Pages'}</span>
                </div>
            </div>
        </footer>
    );
}
