import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Clock, Compass, Globe, Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import GamificationHUD from './GamificationHUD';
import ReadingComfortControls from './ReadingComfortControls';
import { useReadingSettings } from '../context/ReadingSettingsContext';
import { NAV_SECTIONS, isSectionActive, isPageActive, label } from '../lib/navigation';

export default function GlobalHeader({ onToggleSidebar }) {
    const location = useLocation();
    const { language, toggleLanguage, t } = useLanguage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { setIsSearchOpen, setIsTimerOpen } = useReadingSettings();
    const { pathname } = location;
    const currentSection = NAV_SECTIONS.find(section => isSectionActive(section, pathname));
    const zh = language === 'zh';

    return (
        <header className="wl-header">
            <div className="wl-header__bar">
                {/* 左側品牌徽章 + 選用分類側欄開關 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {onToggleSidebar && (
                        <button
                            type="button"
                            onClick={onToggleSidebar}
                            className="mobile-menu-btn wl-tool-btn"
                            style={{ width: '36px', padding: 0, justifyContent: 'center' }}
                            title={zh ? '展開分類篩選側欄' : 'Toggle Categories'}
                            aria-label={zh ? '展開分類篩選側欄' : 'Toggle Categories'}
                        >
                            <Menu size={17} />
                        </button>
                    )}

                    <Link to="/" className="wl-brand">
                        <div className="wl-brand__emblem" aria-hidden="true">
                            <Compass size={19} strokeWidth={2.2} />
                        </div>
                        <div className="brand-text" style={{ whiteSpace: 'nowrap' }}>
                            <div className="wl-brand__title">{t('siteTitle')}</div>
                            <div className="wl-brand__sub">{zh ? '博雅星象館 · 545 門教材與說書宇宙' : 'Scholarly Observatory · 545 Textbooks & Codex'}</div>
                        </div>
                    </Link>
                </div>

                {/* 右側工具列：星際檢索、心流鐘、修行 HUD、護眼閱讀與語系 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                        type="button"
                        onClick={() => setIsSearchOpen(true)}
                        className="wl-tool-btn wl-tool-btn--search"
                        title={zh ? '全站星際檢索 (Ctrl/⌘ + K)' : 'Universal Search (Ctrl/⌘ + K)'}
                    >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                            <Search size={14} color="var(--primary)" />
                            <span className="search-pill-text" style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                                {zh ? '搜尋教材、名校、書籍...' : 'Search courses, books...'}
                            </span>
                        </span>
                        <kbd className="search-kbd" style={{
                            padding: '1px 6px',
                            borderRadius: '5px',
                            background: 'var(--surface-subtle)',
                            border: '1px solid var(--border)',
                            fontSize: '10px',
                            fontWeight: '800',
                            color: 'var(--text-muted)'
                        }}>
                            ⌘K
                        </kbd>
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsTimerOpen(true)}
                        className="wl-tool-btn wl-tool-btn--flow"
                        title={zh ? '開啟沉浸專注心流番茄鐘' : 'Open Focus Flow Timer'}
                    >
                        <Clock size={14} />
                        <span className="timer-pill-text">{zh ? '心流鐘' : 'Flow'}</span>
                    </button>

                    <div className="header-extras">
                        <GamificationHUD />
                        <ReadingComfortControls compact />
                    </div>

                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="wl-tool-btn"
                        style={{ padding: '0 10px', fontWeight: 750, color: 'var(--text)' }}
                        title={zh ? '切換為英文介面' : 'Switch to Traditional Chinese'}
                    >
                        <Globe size={14} color="var(--primary)" />
                        <span>{zh ? 'EN' : '繁中'}</span>
                    </button>

                    <button
                        type="button"
                        className="mobile-menu-btn wl-tool-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label={zh ? '開啟主選單' : 'Open menu'}
                        style={{ width: '36px', padding: 0, justifyContent: 'center' }}
                    >
                        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* 桌面版：第二列主星系導覽，右側顯示當前分區子頁 */}
            <nav className="desktop-nav-links site-nav" aria-label={zh ? '主要導覽' : 'Main navigation'}>
                <div className="site-nav__main">
                    {NAV_SECTIONS.map(section => {
                        const active = section === currentSection;
                        const Icon = section.icon;
                        return (
                            <Link key={section.id} to={section.path} className={active ? 'is-active' : ''} aria-current={active ? 'true' : undefined}>
                                <Icon size={15} />
                                <span>{label(section, language)}</span>
                            </Link>
                        );
                    })}
                </div>
                {currentSection?.children && (
                    <div className="site-nav__sub">
                        {currentSection.children.map(page => {
                            const active = isPageActive(page, pathname);
                            return (
                                <Link key={page.path} to={page.path} className={active ? 'is-active' : ''} aria-current={active ? 'page' : undefined}>
                                    {label(page, language)}
                                </Link>
                            );
                        })}
                    </div>
                )}
            </nav>

            {/* 行動版：分組抽屜選單 */}
            {mobileMenuOpen && (
                <nav className="site-drawer" aria-label={zh ? '行動版選單' : 'Mobile menu'}>
                    <div className="site-drawer__tools">
                        <GamificationHUD />
                        <ReadingComfortControls compact />
                    </div>
                    {NAV_SECTIONS.map(section => {
                        const Icon = section.icon;
                        return (
                            <div key={section.id} className="site-drawer__group">
                                <Link to={section.path} onClick={() => setMobileMenuOpen(false)} className={section === currentSection ? 'is-active' : ''}>
                                    <Icon size={18} />
                                    <span>{label(section, language)}</span>
                                </Link>
                                {section.children && (
                                    <div className="site-drawer__sub">
                                        {section.children.map(page => (
                                            <Link key={page.path} to={page.path} onClick={() => setMobileMenuOpen(false)} className={isPageActive(page, pathname) ? 'is-active' : ''}>
                                                {label(page, language)}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>
            )}
        </header>
    );
}
