import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, BookOpen, Brain, Clock, Compass, GraduationCap, Languages, Moon, School, Search, Sparkles, Sun, X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useReadingSettings } from '../context/ReadingSettingsContext';
import { useGamification } from '../context/GamificationContext';
import { NAV_SECTIONS, label } from '../lib/navigation';
import { DEPARTMENTS } from '../data/higherEducation/taxonomy';
import { SCHOOLS } from '../data/higherEducation/schools';
import { LANGUAGES } from '../data/polyglot/languages';
import { KNOWLEDGE_DOMAINS, LEARNING_ROADMAPS } from '../data/knowledgeTaxonomy';

const SCOPES = [
    { id: 'all', zh: '全部星系', en: 'All' },
    { id: 'he', zh: '大學教材', en: 'Higher Ed' },
    { id: 'book', zh: '說書庫', en: 'Books' },
    { id: 'lang', zh: '多語世界', en: 'Polyglot' },
    { id: 'model', zh: '思維模型', en: 'Models' },
];

export default function GlobalCommandPalette({ isOpen, onOpen, onClose }) {
    const navigate = useNavigate();
    const { language } = useLanguage();
    const zh = language === 'zh';
    const { settings, setTheme, setIsTimerOpen } = useReadingSettings();
    const { openModal } = useGamification() || {};

    const [query, setQuery] = useState('');
    const [scope, setScope] = useState('all');
    const [books, setBooks] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);

    useEffect(() => {
        fetch(import.meta.env.BASE_URL + 'books.json')
            .then(r => r.json())
            .then(data => setBooks(data || []))
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (isOpen) {
            const id = setTimeout(() => {
                setQuery('');
                setScope('all');
                setSelectedIndex(0);
                inputRef.current?.focus();
            }, 30);
            return () => clearTimeout(id);
        }
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onOpen, onClose]);

    const allConcepts = useMemo(() => {
        const list = [];
        KNOWLEDGE_DOMAINS.forEach(domain => {
            domain.subcategories.forEach(sub => {
                sub.concepts.forEach(c => {
                    list.push({
                        ...c,
                        domainTitle: domain.title[language] || domain.title.zh,
                        domainColor: domain.color,
                        subName: sub.name[language] || sub.name.zh
                    });
                });
            });
        });
        return list;
    }, [language]);

    const quickNavs = useMemo(() => NAV_SECTIONS.flatMap(section =>
        [section, ...(section.children || []).filter(page => page.path !== section.path)]
    ).map(item => ({ title: label(item, language), path: item.path, icon: item.icon, scope: 'nav' })), [language]);

    const quickActions = useMemo(() => {
        const isNight = settings.theme === 'night';
        return [
            {
                title: zh ? (isNight ? '切換為自然墨綠日間模式' : '切換為星夜深邃暗黑模式') : (isNight ? 'Switch to Sage Forest Light' : 'Switch to Deep Night Dark'),
                subtitle: zh ? '立即切換全站護眼閱讀色調' : 'Instant reading theme switch',
                icon: isNight ? Sun : Moon,
                color: '#ca7a2c',
                category: zh ? '快捷指令' : 'Quick Action',
                scope: 'nav',
                action: () => setTheme(isNight ? 'forest' : 'night'),
            },
            {
                title: zh ? '啟動沉浸心流番茄鐘' : 'Start Deep Flow Timer',
                subtitle: zh ? '25 / 50 分鐘深度研讀計時與經驗加成' : 'Pomodoro study session with EXP boost',
                icon: Clock,
                color: '#7c3aed',
                category: zh ? '快捷指令' : 'Quick Action',
                scope: 'nav',
                action: () => setIsTimerOpen(true),
            },
            {
                title: zh ? '星際隨機漫遊靈感' : 'Serendipity Random Pick',
                subtitle: zh ? '隨機抽取一本經典好書或跨界觀點' : 'Discover a serendipitous book or idea',
                icon: Sparkles,
                color: '#0284c7',
                category: zh ? '快捷指令' : 'Quick Action',
                scope: 'nav',
                action: () => openModal?.('random_discovery'),
            },
        ];
    }, [zh, settings.theme, setTheme, setIsTimerOpen, openModal]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        const normQ = q.replaceAll('臺', '台');

        if (!q) {
            if (scope === 'he') {
                return DEPARTMENTS.slice(0, 8).map(d => ({
                    title: zh ? d.zh : d.en,
                    subtitle: zh ? `${d.subjects.length} 門完整教材與 PDF 講義` : `${d.subjects.length} full textbooks & PDFs`,
                    path: `/higher-education/${d.id}`,
                    icon: GraduationCap,
                    scope: 'he',
                    category: zh ? '高等教育系所' : 'Departments'
                }));
            }
            if (scope === 'lang') {
                return LANGUAGES.slice(0, 8).map(l => ({
                    title: `${l.native} (${l.id.toUpperCase()})`,
                    subtitle: zh ? l.family.zh : l.family.en,
                    path: `/polyglot/${l.id}`,
                    icon: Languages,
                    scope: 'lang',
                    category: zh ? '20 國語言導覽' : 'Language Guide'
                }));
            }
            if (scope === 'book') {
                return books.slice(0, 7).map(b => ({
                    title: zh ? (b.title_cn || b.title_en) : (b.title_en || b.title_cn),
                    subtitle: `${b.author || ''} · ${b.code || ''}`,
                    path: `/book/${b.id}`,
                    icon: BookOpen,
                    scope: 'book',
                    category: zh ? '精選說書' : 'Book Codex'
                }));
            }
            if (scope === 'model') {
                return allConcepts.slice(0, 7).map(c => ({
                    title: c.name,
                    subtitle: `${c.domainTitle} · ${c.desc.slice(0, 42)}...`,
                    path: '/learning-science',
                    icon: Brain,
                    color: c.domainColor,
                    scope: 'model',
                    category: zh ? '核心思維模型' : 'Mental Models'
                }));
            }

            return [
                ...quickNavs.slice(0, 5).map(item => ({ ...item, category: zh ? '星系導航' : 'Navigation' })),
                ...quickActions,
                ...LEARNING_ROADMAPS.slice(0, 2).map(r => ({
                    title: r.title[language] || r.title.zh,
                    subtitle: r.subtitle[language] || r.subtitle.zh,
                    path: '/universe',
                    icon: Compass,
                    color: r.color,
                    scope: 'nav',
                    category: zh ? '跨界學習路徑' : 'Learning Tracks'
                }))
            ];
        }

        const items = [];

        // 1. 高等教育：名校、系所與 545 門完整教材
        if (scope === 'all' || scope === 'he') {
            SCHOOLS.filter(s => `${s.zh} ${s.short} ${s.en} ${s.enShort}`.toLowerCase().replaceAll('臺', '台').includes(normQ))
                .slice(0, scope === 'he' ? 6 : 3)
                .forEach(s => {
                    items.push({
                        title: zh ? `${s.zh} (${s.short})` : s.en,
                        subtitle: zh ? `${s.en} · 開放課程與系所總覽` : `${s.zh} · Open courses & departments`,
                        path: `/higher-education/schools/${s.id}`,
                        icon: School,
                        scope: 'he',
                        category: zh ? '世界與台灣頂大' : 'Universities'
                    });
                });

            DEPARTMENTS.flatMap(dept => [
                { item: dept, path: `/higher-education/${dept.id}`, sub: zh ? `${dept.subjects.length} 門完整教材` : `${dept.subjects.length} subjects`, isSubj: false },
                ...dept.subjects.map(s => ({
                    item: s,
                    path: `/higher-education/${dept.id}/${s.id}`,
                    sub: zh ? `${dept.zh} · 完整教材與 PDF 講義` : `${dept.en} · Full Textbook & PDF`,
                    isSubj: true
                })),
            ])
                .filter(({ item }) => `${item.zh} ${item.en} ${item.id}`.toLowerCase().replaceAll('臺', '台').includes(normQ))
                .slice(0, scope === 'he' ? 14 : 6)
                .forEach(({ item, path, sub, isSubj }) => {
                    items.push({
                        title: zh ? item.zh : item.en,
                        subtitle: sub,
                        path,
                        icon: GraduationCap,
                        scope: 'he',
                        category: isSubj ? (zh ? '大學完整教材' : 'Textbook') : (zh ? '大學系所' : 'Department')
                    });
                });
        }

        // 2. 說書庫
        if (scope === 'all' || scope === 'book') {
            books.filter(b => {
                const blob = `${b.title_cn || ''} ${b.title_en || ''} ${b.author || ''} ${b.code || ''} ${(b.tags || []).join(' ')}`.toLowerCase();
                return blob.includes(q);
            })
                .slice(0, scope === 'book' ? 12 : 5)
                .forEach(b => {
                    items.push({
                        id: b.id,
                        title: zh ? (b.title_cn || b.title_en) : (b.title_en || b.title_cn),
                        subtitle: `${b.author || ''} · ${b.code || ''}`,
                        path: `/book/${b.id}`,
                        icon: BookOpen,
                        scope: 'book',
                        category: zh ? '說書典籍' : 'Books'
                    });
                });
        }

        // 3. 多語世界 20 種語言
        if (scope === 'all' || scope === 'lang') {
            LANGUAGES.filter(l => `${l.native} ${l.id} ${l.family.zh} ${l.family.en} ${l.script.zh} ${l.script.en}`.toLowerCase().includes(normQ))
                .slice(0, scope === 'lang' ? 12 : 3)
                .forEach(l => {
                    items.push({
                        title: `${l.native} (${l.id.toUpperCase()})`,
                        subtitle: zh ? `${l.family.zh} · ${l.script.zh}` : `${l.family.en} · ${l.script.en}`,
                        path: `/polyglot/${l.id}`,
                        icon: Languages,
                        color: '#0d9488',
                        scope: 'lang',
                        category: zh ? '多語世界' : 'Polyglot'
                    });
                });
        }

        // 4. 學習科學思維模型
        if (scope === 'all' || scope === 'model') {
            allConcepts.filter(c => c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.domainTitle.toLowerCase().includes(q))
                .slice(0, scope === 'model' ? 12 : 4)
                .forEach(c => {
                    items.push({
                        title: c.name,
                        subtitle: `${c.domainTitle} · ${c.desc.slice(0, 45)}...`,
                        path: '/learning-science',
                        icon: Brain,
                        color: c.domainColor,
                        scope: 'model',
                        category: zh ? '思維模型' : 'Mental Models'
                    });
                });
        }

        // 5. 站點導航與快捷指令
        if (scope === 'all') {
            quickNavs.forEach(nav => {
                if (nav.title.toLowerCase().includes(q)) {
                    items.push({ ...nav, category: zh ? '站點導航' : 'Navigation' });
                }
            });
            quickActions.forEach(act => {
                if (act.title.toLowerCase().includes(q)) {
                    items.push(act);
                }
            });
        }

        return items;
    }, [query, scope, books, allConcepts, quickNavs, quickActions, zh, language]);

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % Math.max(1, results.length));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + results.length) % Math.max(1, results.length));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (results[selectedIndex]) {
                handleSelect(results[selectedIndex]);
            }
        }
    };

    const handleSelect = (item) => {
        onClose();
        if (item.action) {
            item.action();
        } else if (item.path) {
            navigate(item.path);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 10000,
                background: 'rgba(10, 18, 14, 0.68)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                paddingTop: '10vh',
                paddingLeft: '16px',
                paddingRight: '16px',
                animation: 'fadeIn 0.15s ease'
            }}
        >
            <div
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={zh ? '全站星際檢索' : 'Universal Search'}
                style={{
                    width: '100%',
                    maxWidth: '660px',
                    background: 'var(--card-bg)',
                    color: 'var(--text)',
                    borderRadius: '22px',
                    boxShadow: '0 28px 70px -15px rgba(0, 0, 0, 0.48)',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    animation: 'scaleUp 0.15s ease'
                }}
            >
                {/* Search Input */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--border-light)',
                    gap: '12px',
                    background: 'var(--surface-subtle)'
                }}>
                    <Search size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={e => {
                            setQuery(e.target.value);
                            setSelectedIndex(0);
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder={zh ? '搜尋 545 門大學教材、60 所名校、700 本說書、20 種語言或思維模型...' : 'Search 545 textbooks, 60 universities, 700 books, 20 languages...'}
                        style={{
                            flex: 1,
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            fontSize: '15px',
                            fontWeight: '650',
                            color: 'var(--text)'
                        }}
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => { setQuery(''); setSelectedIndex(0); }}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '4px',
                                color: 'var(--text-muted)'
                            }}
                        >
                            <X size={16} />
                        </button>
                    )}
                    <kbd style={{
                        padding: '2px 8px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: '750',
                        color: 'var(--text-muted)'
                    }}>
                        ESC
                    </kbd>
                </div>

                {/* Scope Filter Pills */}
                <div style={{
                    display: 'flex',
                    gap: '6px',
                    padding: '10px 16px',
                    borderBottom: '1px solid var(--border-light)',
                    overflowX: 'auto',
                    background: 'var(--card-bg)'
                }}>
                    {SCOPES.map(s => {
                        const active = scope === s.id;
                        return (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => { setScope(s.id); setSelectedIndex(0); inputRef.current?.focus(); }}
                                style={{
                                    padding: '4px 12px',
                                    borderRadius: '999px',
                                    border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                                    background: active ? 'var(--primary)' : 'transparent',
                                    color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                                    fontSize: '12px',
                                    fontWeight: active ? 800 : 650,
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    transition: 'all 0.14s ease'
                                }}
                            >
                                {zh ? s.zh : s.en}
                            </button>
                        );
                    })}
                </div>

                {/* Results List */}
                <div style={{ maxHeight: '410px', overflowY: 'auto', padding: '10px 12px' }}>
                    {results.length === 0 ? (
                        <div style={{ padding: '36px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            <div style={{ fontSize: '14px', fontWeight: '750', color: 'var(--text)' }}>
                                {zh ? '查無符合條件的星體內容' : 'No matching items found'}
                            </div>
                            <div style={{ fontSize: '12px', marginTop: '6px' }}>
                                {zh ? '試試搜尋「熱力學」、「MIT」、「藥物分析」、「原子習慣」、「日語」或「費曼」' : 'Try searching Thermodynamics, MIT, Habits, Japanese, or Feynman'}
                            </div>
                        </div>
                    ) : (
                        results.map((item, idx) => {
                            const isSelected = idx === selectedIndex;
                            const IconComponent = item.icon || BookOpen;

                            return (
                                <div
                                    key={`${item.path || item.title}-${idx}`}
                                    onClick={() => handleSelect(item)}
                                    onMouseEnter={() => setSelectedIndex(idx)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '14px',
                                        padding: '11px 14px',
                                        borderRadius: '12px',
                                        background: isSelected ? 'var(--sidebar-active)' : 'transparent',
                                        cursor: 'pointer',
                                        transition: 'all 0.1s ease',
                                        border: isSelected ? '1px solid var(--border)' : '1px solid transparent'
                                    }}
                                >
                                    <div style={{
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '10px',
                                        background: item.color ? `${item.color}1e` : 'var(--tag-bg)',
                                        color: item.color || 'var(--primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0
                                    }}>
                                        <IconComponent size={18} />
                                    </div>

                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.title}
                                            </span>
                                            {item.category && (
                                                <span style={{
                                                    fontSize: '10px',
                                                    padding: '2px 8px',
                                                    borderRadius: '6px',
                                                    background: 'var(--surface-subtle)',
                                                    border: '1px solid var(--border-light)',
                                                    color: 'var(--text-muted)',
                                                    fontWeight: '750',
                                                    flexShrink: 0
                                                }}>
                                                    {item.category}
                                                </span>
                                            )}
                                        </div>
                                        {item.subtitle && (
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.subtitle}
                                            </div>
                                        )}
                                    </div>

                                    <ArrowRight size={14} color={isSelected ? 'var(--primary)' : 'var(--text-muted)'} style={{ flexShrink: 0 }} />
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer hints */}
                <div style={{
                    padding: '10px 18px',
                    background: 'var(--surface-subtle)',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    fontWeight: '650'
                }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <span>↑↓ {zh ? '移動' : 'Navigate'}</span>
                        <span>↵ {zh ? '前往' : 'Open'}</span>
                        <span>ESC {zh ? '關閉' : 'Close'}</span>
                    </div>
                    <span>✦ WeLearn {zh ? '星際檢索樞紐' : 'Command Hub'}</span>
                </div>
            </div>
        </div>
    );
}
