import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    ArrowUpRight,
    ChevronDown,
    ChevronRight,
    Compass,
    Palette,
    Search,
    X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useGamification } from '../context/GamificationContext';
import { useReadingSettings } from '../context/ReadingSettingsContext';
import { COSMIC_REALMS } from '../lib/gamification';
import { COLLEGES } from '../data/higherEducation/taxonomy';
import { NAV_SECTIONS, isSectionActive, isPageActive, label } from '../lib/navigation';

export default function Sidebar({ books, filters = { search: '', tags: [], playlist: '' }, onFiltersChange = () => {}, isOpen, onClose }) {
    const { language, t, translateTag } = useLanguage();
    const zh = language === 'zh';
    const { state, trackExternalVisit } = useGamification();
    const { setIsSettingsOpen } = useReadingSettings();
    const location = useLocation();

    const [tagsOpen, setTagsOpen] = useState(false);
    const [playlistsOpen, setPlaylistsOpen] = useState(false);
    const [collegesOpen, setCollegesOpen] = useState(true);
    const [realmsOpen, setRealmsOpen] = useState(true);

    const allTags = [...new Set((books || []).flatMap(b => b.tags || []))].sort();
    const allPlaylists = [...new Set((books || []).map(b => b.playlist).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const hasBooks = (books || []).length > 0;

    const toggleTag = (tag) => {
        const newTags = filters.tags.includes(tag)
            ? filters.tags.filter(item => item !== tag)
            : [...filters.tags, tag];
        onFiltersChange({ ...filters, tags: newTags });
        if (window.innerWidth <= 768 && onClose) onClose();
    };

    const togglePlaylist = (playlist) => {
        onFiltersChange({ ...filters, playlist: filters.playlist === playlist ? '' : playlist });
        if (window.innerWidth <= 768 && onClose) onClose();
    };

    const clearAll = () => {
        onFiltersChange({ search: '', tags: [], playlist: '' });
        if (window.innerWidth <= 768 && onClose) onClose();
    };
    const hasFilters = filters.search || (filters.tags && filters.tags.length > 0) || filters.playlist;

    const handleExternalRealmClick = (realm) => {
        trackExternalVisit(realm.id);
        window.open(realm.url, '_blank', 'noopener,noreferrer');
        if (window.innerWidth <= 768 && onClose) onClose();
    };

    return (
        <>
            <div
                className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            />

            <aside className={`sidebar-desktop ${isOpen ? 'open' : ''}`} style={{
                width: '264px',
                flexShrink: 0,
                background: 'var(--sidebar-bg)',
                backdropFilter: 'blur(var(--sidebar-blur))',
                WebkitBackdropFilter: 'blur(var(--sidebar-blur))',
                borderRight: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                height: '100dvh',
                maxHeight: '100vh',
                position: 'sticky',
                top: 0,
                bottom: 0,
                zIndex: 90,
                overflowY: 'auto',
                overflowX: 'hidden',
                touchAction: 'pan-y',
                WebkitOverflowScrolling: 'touch',
                padding: '20px 0 80px 0',
                transition: 'all var(--transition-med)',
            }}>
                {/* 側欄標題列（與右側頁首分工，避免雙重 Logo 與重複主導覽） */}
                <div style={{ padding: '0 18px 14px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                        <div style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '9px',
                            background: 'var(--sidebar-active)',
                            color: 'var(--primary)',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0
                        }}>
                            <Compass size={16} />
                        </div>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--text)', lineHeight: 1.2 }}>
                                {hasBooks ? (zh ? '典籍篩選與分類索引' : 'Codex Filter & Index') : (zh ? '星系探索捷徑' : 'Quick Portals')}
                            </div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>
                                {hasBooks ? (zh ? `共 ${(books || []).length} 本館藏精選` : `${(books || []).length} books`) : t('siteSubtitle')}
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="mobile-menu-btn"
                        onClick={onClose}
                        style={{ flexShrink: 0, color: 'var(--text)' }}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* 僅於非說書庫或行動抽屜需要時顯示分區導覽，消除桌面版與頁首重複之選單 */}
                {!hasBooks && (
                    <nav className="site-sidebar-nav" aria-label={zh ? '分區導覽' : 'Sections'}>
                        {NAV_SECTIONS.map(section => {
                            const active = isSectionActive(section, location.pathname);
                            const Icon = section.icon;
                            return (
                                <React.Fragment key={section.id}>
                                    <Link to={section.path} onClick={onClose} className={active ? 'is-active' : ''}>
                                        <Icon size={17} />
                                        <span>{label(section, language)}</span>
                                    </Link>
                                    {active && section.children?.map(page => (
                                        <Link
                                            key={page.path}
                                            to={page.path}
                                            onClick={onClose}
                                            className={`is-child ${isPageActive(page, location.pathname) ? 'is-active' : ''}`}
                                        >
                                            {label(page, language)}
                                        </Link>
                                    ))}
                                </React.Fragment>
                            );
                        })}
                    </nav>
                )}

                {/* 說書庫專用篩選：搜尋、標籤與播放清單（僅於有書籍資料時顯示，避免空白折疊列） */}
                {hasBooks ? (
                    <>
                        <div style={{ padding: '4px 16px 14px' }}>
                            <div style={{ position: 'relative' }}>
                                <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    value={filters.search}
                                    onChange={e => onFiltersChange({ ...filters, search: e.target.value })}
                                    placeholder={t('search')}
                                    style={{
                                        width: '100%', padding: '9px 28px 9px 35px', borderRadius: '10px',
                                        border: '1px solid var(--border)', background: 'var(--card-bg)', fontSize: '13px',
                                        outline: 'none', color: 'var(--text)', transition: 'all var(--transition-fast)',
                                    }}
                                />
                                {filters.search && (
                                    <button
                                        type="button"
                                        onClick={() => onFiltersChange({ ...filters, search: '' })}
                                        style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-muted)' }}
                                    >
                                        <X size={13} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {hasFilters && (
                            <div style={{ padding: '0 16px 10px' }}>
                                <button
                                    type="button"
                                    onClick={clearAll}
                                    style={{
                                        fontSize: '11.5px', color: 'var(--primary)', background: 'none', border: 'none',
                                        cursor: 'pointer', padding: 0, textDecoration: 'underline', fontWeight: '700'
                                    }}
                                >
                                    {zh ? '清除所有篩選' : 'Clear all filters'}
                                </button>
                            </div>
                        )}

                        {/* Tags */}
                        <div style={{ borderTop: '1px solid var(--border-light)' }}>
                            <button
                                type="button"
                                onClick={() => setTagsOpen(o => !o)}
                                style={{
                                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '12px 18px', background: 'none', border: 'none', cursor: 'pointer',
                                    fontSize: '11px', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em',
                                }}
                            >
                                <span>{t('tags')} ({allTags.length})</span>
                                {tagsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                            </button>
                            {tagsOpen && (
                                <div style={{ padding: '4px 14px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    {allTags.map(tag => {
                                        const active = filters.tags.includes(tag);
                                        return (
                                            <button
                                                key={tag}
                                                type="button"
                                                onClick={() => toggleTag(tag)}
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: '6px',
                                                    padding: '6px 9px', borderRadius: '7px', border: 'none',
                                                    background: active ? 'var(--sidebar-active)' : 'transparent',
                                                    color: active ? 'var(--primary)' : 'var(--text-secondary)',
                                                    cursor: 'pointer', fontSize: '12.5px', textAlign: 'left',
                                                    fontWeight: active ? '750' : '500',
                                                }}
                                            >
                                                {translateTag(tag)}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Playlists */}
                        <div style={{ borderTop: '1px solid var(--border-light)' }}>
                            <button
                                type="button"
                                onClick={() => setPlaylistsOpen(o => !o)}
                                style={{
                                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '12px 18px', background: 'none', border: 'none', cursor: 'pointer',
                                    fontSize: '11px', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em',
                                }}
                            >
                                <span>{t('playlists')} ({allPlaylists.length})</span>
                                {playlistsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                            </button>
                            {playlistsOpen && (
                                <div style={{ padding: '4px 14px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <button
                                        type="button"
                                        onClick={() => onFiltersChange({ ...filters, playlist: '' })}
                                        style={{
                                            display: 'flex', alignItems: 'center', padding: '6px 9px', borderRadius: '7px',
                                            border: 'none', background: !filters.playlist ? 'var(--sidebar-active)' : 'transparent',
                                            color: !filters.playlist ? 'var(--primary)' : 'var(--text-secondary)',
                                            cursor: 'pointer', fontSize: '12px', textAlign: 'left',
                                            fontWeight: !filters.playlist ? '750' : '500',
                                        }}
                                    >
                                        {t('all')}
                                    </button>
                                    {allPlaylists.map(pl => {
                                        const active = filters.playlist === pl;
                                        return (
                                            <button
                                                key={pl}
                                                type="button"
                                                onClick={() => togglePlaylist(pl)}
                                                style={{
                                                    display: 'flex', alignItems: 'center', padding: '6px 9px', borderRadius: '7px',
                                                    border: 'none', background: active ? 'var(--sidebar-active)' : 'transparent',
                                                    color: active ? 'var(--primary)' : 'var(--text-secondary)',
                                                    cursor: 'pointer', fontSize: '11.5px', textAlign: 'left',
                                                    fontWeight: active ? '750' : '500',
                                                    lineHeight: '1.35',
                                                }}
                                            >
                                                {pl}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    /* 非說書庫頁：顯示高等教育 11 大學院直達星門 */
                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '4px' }}>
                        <button
                            type="button"
                            onClick={() => setCollegesOpen(o => !o)}
                            style={{
                                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '12px 18px', background: 'none', border: 'none', cursor: 'pointer',
                                fontSize: '11px', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em',
                            }}
                        >
                            <span>🎓 {zh ? '11 大學院教材直達' : '11 Colleges'}</span>
                            {collegesOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </button>
                        {collegesOpen && (
                            <div style={{ padding: '0 14px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                {COLLEGES.map(col => (
                                    <Link
                                        key={col.id}
                                        to={`/higher-education#${col.id}`}
                                        onClick={onClose}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '6px 10px',
                                            borderRadius: '8px',
                                            textDecoration: 'none',
                                            color: 'var(--text-secondary)',
                                            fontSize: '12.5px',
                                            fontWeight: 650,
                                        }}
                                    >
                                        <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: col.color, flexShrink: 0 }} />
                                        <span>{zh ? col.zh : col.en}</span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* External Realms Portals */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '4px' }}>
                    <button
                        type="button"
                        onClick={() => setRealmsOpen(o => !o)}
                        style={{
                            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '12px 18px', background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: '11px', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em',
                        }}
                    >
                        <span>✦ {zh ? '跨文明姊妹星域' : 'Cosmic Realms'}</span>
                        {realmsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    {realmsOpen && (
                        <div style={{ padding: '0 14px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {COSMIC_REALMS.filter(r => r.url !== '#').map(realm => {
                                const visitCount = state.externalVisits?.[realm.id] || 0;
                                return (
                                    <button
                                        key={realm.id}
                                        type="button"
                                        onClick={() => handleExternalRealmClick(realm)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '8px 10px',
                                            borderRadius: '8px',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            transition: 'background 0.15s ease'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--sidebar-active)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: realm.color, flexShrink: 0 }} />
                                            <span style={{ fontSize: '12px', fontWeight: '650', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {zh ? realm.name.zh : realm.name.en}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                            {visitCount > 0 && (
                                                <span style={{ fontSize: '10px', color: realm.color, fontWeight: '800', background: 'var(--surface-subtle)', padding: '1px 5px', borderRadius: '4px' }}>
                                                    {visitCount}
                                                </span>
                                            )}
                                            <ArrowUpRight size={13} color={realm.color} />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Reading comfort & themes toggle */}
                <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border-light)', marginTop: 'auto' }}>
                    <button
                        type="button"
                        onClick={() => {
                            setIsSettingsOpen(true);
                            if (window.innerWidth <= 768 && onClose) onClose();
                        }}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            border: '1px solid var(--border)',
                            background: 'var(--card-bg)',
                            color: 'var(--text)',
                            fontSize: '13px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                        }}
                    >
                        <Palette size={15} color="var(--primary)" />
                        <span>{zh ? '閱讀舒適度設定' : 'Reading Preferences'}</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
