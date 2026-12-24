import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Search, Clock, Menu, X } from 'lucide-react';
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
    const onOpenSearch = () => setIsSearchOpen(true);
    const onOpenTimer = () => setIsTimerOpen(true);

    const { pathname } = location;
    const currentSection = NAV_SECTIONS.find(section => isSectionActive(section, pathname));

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            background: 'var(--sidebar-bg)',
            backdropFilter: 'blur(var(--sidebar-blur))',
            WebkitBackdropFilter: 'blur(var(--sidebar-blur))',
            borderBottom: '1px solid var(--border-light)',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.03)',
            transition: 'all var(--transition-fast)'
        }}>
            <div style={{
                maxWidth: '1500px',
                margin: '0 auto',
                padding: '10px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
            }}>
                {/* Left Brand + Sidebar toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {onToggleSidebar && (
                        <button
                            onClick={onToggleSidebar}
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                border: '1px solid var(--border)',
                                background: 'var(--card-bg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--text)'
                            }}
                            title={language === 'zh' ? '展開分類側邊欄' : 'Toggle Categories'}
                        >
                            <Menu size={18} />
                        </button>
                    )}

                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit' }}>
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #2d6648, #1b452e)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            boxShadow: '0 4px 10px rgba(45, 102, 72, 0.25)',
                            flexShrink: 0
                        }}>
                            🌌
                        </div>
                        <div className="brand-text" style={{ whiteSpace: 'nowrap' }}>
                            <div style={{ fontWeight: '850', fontSize: '16px', lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--text)' }}>
                                {t('siteTitle')}
                            </div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: '600' }}>
                                知識宇宙 · 深度研讀
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Right Action Tools: Search, Timer, HUD, Comfort, Language */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {/* Command Palette Trigger */}
                    <button
                        onClick={onOpenSearch}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 12px',
                            borderRadius: '10px',
                            border: '1px solid var(--border)',
                            background: 'var(--card-bg)',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: '600',
                            transition: 'all 0.15s ease'
                        }}
                        title={language === 'zh' ? '全站搜尋 (Ctrl+K)' : 'Search (Ctrl+K)'}
                    >
                        <Search size={14} color="var(--primary)" />
                        <span className="search-pill-text" style={{ fontSize: '12px' }}>
                            {language === 'zh' ? '搜尋...' : 'Search...'}
                        </span>
                        <kbd className="search-kbd" style={{
                            padding: '1px 5px',
                            borderRadius: '4px',
                            background: 'var(--bg)',
                            border: '1px solid var(--border)',
                            fontSize: '10px',
                            fontWeight: '800',
                            color: 'var(--text-muted)'
                        }}>
                            ⌘K
                        </kbd>
                    </button>

                    {/* Flow Timer Trigger */}
                    <button
                        onClick={onOpenTimer}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '7px 12px',
                            borderRadius: '10px',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(99, 102, 241, 0.08))',
                            color: '#7c3aed',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '800',
                            transition: 'all 0.15s ease'
                        }}
                        title={language === 'zh' ? '開啟沉浸專注心流番茄鐘' : 'Open Focus Flow Timer'}
                    >
                        <Clock size={14} />
                        <span className="timer-pill-text">{language === 'zh' ? '心流鐘' : 'Timer'}</span>
                    </button>

                    {/* 等級、任務與閱讀設定：手機版收進選單 */}
                    <div className="header-extras">
                        <GamificationHUD />
                        <ReadingComfortControls compact />
                    </div>

                    {/* Language Switch */}
                    <button
                        onClick={toggleLanguage}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 10px',
                            borderRadius: '10px',
                            border: '1px solid var(--border)',
                            background: 'var(--card-bg)',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '750',
                            color: 'var(--text)',
                            transition: 'all 0.15s ease'
                        }}
                    >
                        <Globe size={14} color="var(--primary)" />
                        <span>{language === 'zh' ? 'EN' : '中文'}</span>
                    </button>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label={language === 'zh' ? '開啟選單' : 'Open menu'}
                        style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            border: '1px solid var(--border)',
                            background: 'var(--card-bg)',
                            color: 'var(--text)',
                            cursor: 'pointer'
                        }}
                    >
                        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* 桌面版：第二列主導覽，右側顯示目前分區的子頁面 */}
            <nav className="desktop-nav-links site-nav" aria-label={language === 'zh' ? '主要導覽' : 'Main navigation'}>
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

            {/* 手機版：分組選單 */}
            {mobileMenuOpen && (
                <nav className="site-drawer" aria-label={language === 'zh' ? '選單' : 'Menu'}>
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
