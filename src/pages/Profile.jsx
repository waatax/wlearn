import React, { useState, useEffect } from 'react';
import { useGamification } from '../context/GamificationContext';
import { useLanguage } from '../context/LanguageContext';
import { COSMIC_REALMS, BADGES_CATALOG } from '../lib/gamification';
import GlobalHeader from '../components/GlobalHeader';
import BottomNavbar from '../components/BottomNavbar';
import SiteFooter from '../components/SiteFooter';
import {
    User,
    Sparkles,
    Flame,
    BookOpen,
    Bookmark,
    Edit3,
    Trophy,
    Globe,
    Download,
    Upload,
    RotateCcw,
    Copy,
    Check,
    Menu,
    Trash2,
    ArrowRight,
    Brain,
    Target,
    Compass,
    Award,
    Shield,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
    const {
        state,
        levelInfo,
        exportData,
        importData,
        resetProgress
    } = useGamification();
    const { language, t } = useLanguage();
    const [allBooks, setAllBooks] = useState([]);
    const [activeTab, setActiveTab] = useState('notes'); // notes, bookmarks, read
    const [copied, setCopied] = useState(false);
    const [showRoadmap, setShowRoadmap] = useState(true);

    useEffect(() => {
        fetch(import.meta.env.BASE_URL + 'books.json')
            .then(r => r.json())
            .then(data => setAllBooks(data))
            .catch(() => {});
    }, []);

    const bookmarkedBooksList = allBooks.filter(b => (state.bookmarkedBooks || []).includes(b.id));
    const readBooksList = allBooks.filter(b => (state.readBooks || []).includes(b.id));
    const notesEntries = Object.entries(state.notes || {}).filter(([, text]) => (text || '').trim().length > 0);

    const handleSharePassport = () => {
        const title = language === 'zh' ? levelInfo.title.zh : levelInfo.title.en;
        const text = `🌌【WeLearn 知識宇宙 · 學者冒險證書】\n` +
            `👤 稱號：Lv.${levelInfo.level} ${title}\n` +
            `⚡ 累積經驗：${state.exp} EXP | 靈感點數：${state.sparks} Sparks\n` +
            `🔥 連勝天數：${state.streak || 0} 天\n` +
            `📚 已研讀書籍：${(state.readBooks || []).length} 本\n` +
            `🏆 已解鎖徽章：${(state.unlockedBadges || []).length} 個\n` +
            `🚀 探索知識宇宙：https://waatax.github.io/wlearn`;

        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        });
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target?.result);
                if (importData(json)) {
                    alert(language === 'zh' ? '學習進度匯入成功！' : 'Progress imported successfully!');
                } else {
                    alert(language === 'zh' ? '無效的備份檔案格式' : 'Invalid backup file format');
                }
            } catch {
                alert(language === 'zh' ? '解析備份檔案失敗' : 'Failed to parse backup file');
            }
        };
        reader.readAsText(file);
    };

    const handleExportAllNotesAsMarkdown = () => {
        if (notesEntries.length === 0) return;
        const dateStr = new Date().toISOString().split('T')[0];
        let md = `# 🌌 WeLearn 知識宇宙 · 全體研讀筆記與書摘總匯\n\n- **匯出時間**：${dateStr}\n- **筆記總篇數**：共 ${notesEntries.length} 篇\n\n---\n\n`;

        notesEntries.forEach(([bId, text], idx) => {
            const b = allBooks.find(item => String(item.id) === String(bId));
            const bTitle = b ? (language === 'zh' ? (b.title_cn || b.title_en) : (b.title_en || b.title_cn)) : `書籍 #${bId}`;
            const bAuthor = b ? (language === 'zh' ? (b.author || b.author_en) : (b.author_en || b.author)) : '未知作者';
            md += `### ${idx + 1}. 《${bTitle}》\n- **作者**：${bAuthor}\n- **書籍編號**：${b?.code || 'N/A'}\n- **研讀連結**：https://waatax.github.io/wlearn/book/${bId}\n\n${text}\n\n---\n\n`;
        });

        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `WeLearn_全體研讀筆記_${dateStr}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="wl-theme-surface" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <GlobalHeader />

            <div style={{ display: 'flex', flex: 1 }}>
                {/* Main Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

                <div style={{ padding: '28px 24px 32px', maxWidth: '1220px', width: '100%', margin: '0 auto' }}>
                    {/* Luminous Scholar Passport Card */}
                    <section className="wl-cosmos-hero" style={{ marginBottom: '32px' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px', position: 'relative', zIndex: 2 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div className="wl-brand__emblem" style={{ width: '68px', height: '68px', borderRadius: '20px' }}>
                                    <Compass size={32} />
                                </div>
                                <div>
                                    <div className="wl-eyebrow" style={{ marginBottom: '6px' }}>
                                        <Sparkles size={12} />
                                        <span>SCHOLAR PASSPORT · RANK: {levelInfo.rank}</span>
                                    </div>
                                    <h1 style={{ fontSize: '1.75rem', margin: '0 0 4px 0' }}>
                                        Lv.{levelInfo.level} {language === 'zh' ? levelInfo.title.zh : levelInfo.title.en}
                                    </h1>
                                    <p style={{ fontSize: '13.5px', color: 'var(--hero-lead)', margin: 0 }}>
                                        {language === 'zh' ? 'WeLearn 知識宇宙跨領域探索者護照' : 'Cross-Disciplinary Cosmic Polymath Passport'}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleSharePassport}
                                className="wl-hero-btn wl-hero-btn--secondary"
                            >
                                {copied ? <Check size={16} color="var(--primary)" /> : <Copy size={16} />}
                                <span>{copied ? t('copied') : t('sharePassport')}</span>
                            </button>
                        </div>

                        {/* 4 Stats Grid */}
                        <div className="wl-telemetry-strip" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
                            <div className="wl-telemetry-item">
                                <strong>{state.exp}</strong>
                                <span>⚡ {t('exp')}</span>
                            </div>
                            <div className="wl-telemetry-item">
                                <strong>{state.streak || 0} {language === 'zh' ? '天' : 'd'}</strong>
                                <span>🔥 {t('streak')}</span>
                            </div>
                            <div className="wl-telemetry-item">
                                <strong>{(state.readBooks || []).length} {language === 'zh' ? '本' : ''}</strong>
                                <span>📖 {t('booksReadCount')}</span>
                            </div>
                            <div className="wl-telemetry-item">
                                <strong>{(state.unlockedBadges || []).length} {language === 'zh' ? '個' : ''}</strong>
                                <span>🏆 {language === 'zh' ? '已解鎖勳章' : 'Badges Unlocked'}</span>
                            </div>
                        </div>
                    </section>

                    {/* Scholar Growth & Mastery Roadmap */}
                    <div style={{
                        background: 'white',
                        borderRadius: 'var(--radius-lg)',
                        padding: '28px 32px',
                        border: '1px solid var(--border-light)',
                        boxShadow: 'var(--card-shadow)',
                        marginBottom: '36px',
                        animation: 'fadeInUp 0.6s var(--transition-med) 0.15s both',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                                    <Compass size={14} />
                                    <span>{language === 'zh' ? '認知成長階梯' : 'Mastery Ladder'}</span>
                                </div>
                                <h3 style={{ margin: 0, fontSize: '19px', fontWeight: '850', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span>🌱 {language === 'zh' ? '學者認知成熟度躍遷矩陣表' : 'Scholar Cognitive Maturity Matrix'}</span>
                                </h3>
                            </div>

                            <button
                                onClick={() => setShowRoadmap(!showRoadmap)}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '8px 14px',
                                    borderRadius: '10px',
                                    background: 'var(--bg)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text)',
                                    fontSize: '12px',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease'
                                }}
                            >
                                <span>{showRoadmap ? (language === 'zh' ? '收合天梯' : 'Collapse') : (language === 'zh' ? '展開天梯' : 'Expand')}</span>
                                {showRoadmap ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                        </div>

                        {showRoadmap && (
                            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', minWidth: '700px' }}>
                                    <thead>
                                        <tr style={{ background: 'var(--bg)', color: 'var(--text-secondary)' }}>
                                            <th style={{ padding: '12px 14px', fontWeight: '800', width: '20%' }}>{language === 'zh' ? '認知成熟階段' : 'Maturity Stage'}</th>
                                            <th style={{ padding: '12px 14px', fontWeight: '800', width: '25%' }}>{language === 'zh' ? '典型心智特徵' : 'Behavioral Pattern'}</th>
                                            <th style={{ padding: '12px 14px', fontWeight: '800', width: '15%' }}>{language === 'zh' ? '長期留存率' : 'Retention Rate'}</th>
                                            <th style={{ padding: '12px 14px', fontWeight: '800', width: '40%' }}>{language === 'zh' ? '躍遷破局修練法' : 'Breakthrough Protocol'}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            {
                                                stage: language === 'zh' ? '一階 · 資訊囤積者' : 'Stage 1: Hoarder',
                                                badge: '📥 Lv.1',
                                                color: '#64748b',
                                                pattern: language === 'zh' ? '狂存書單、收藏文章，但很少真正讀完' : 'Bookmarking without reading; false comfort',
                                                retention: '0% ~ 5%',
                                                protocol: language === 'zh' ? '啟動「兩分鐘法則」：每天只讀 1 頁書或觀看 3 分鐘摘要' : 'Start with 2-minute rule; read 1 page daily'
                                            },
                                            {
                                                stage: language === 'zh' ? '二階 · 被動劃線者' : 'Stage 2: Highlighter',
                                                badge: '🖍️ Lv.2',
                                                color: '#3b82f6',
                                                pattern: language === 'zh' ? '整本畫滿螢光筆，產生「我懂了」的熟悉感幻覺' : 'Highlighting text; illusion of competence',
                                                retention: '5% ~ 15%',
                                                protocol: language === 'zh' ? '強制闔上書本：用白話寫下 3 句話核心摘要與痛點' : 'Close book and retrieve 3 key takeaways actively'
                                            },
                                            {
                                                stage: language === 'zh' ? '三階 · 結構提取者' : 'Stage 3: Structurer',
                                                badge: '🧩 Lv.3',
                                                color: '#8b5cf6',
                                                pattern: language === 'zh' ? '構建心智圖譜與邏輯脈絡，掌握作者底層骨架' : 'Building concept maps and mental models',
                                                retention: '30% ~ 50%',
                                                protocol: language === 'zh' ? '艾賓浩斯間隔提取：在 Day 1、3、7 主動自我測驗提問' : 'Execute spaced retrieval practice on Days 1, 3, 7'
                                            },
                                            {
                                                stage: language === 'zh' ? '四階 · 費曼轉譯者' : 'Stage 4: Feynman',
                                                badge: '🎯 Lv.4',
                                                color: '#10b981',
                                                pattern: language === 'zh' ? '能將高深概念以小學生聽得懂的話教導他人' : 'Translating complex ideas for beginners; teaching',
                                                retention: '70% ~ 90%',
                                                protocol: language === 'zh' ? '輸學合一：撰寫 7 天行動協議，將知識融入日常決策' : 'Feynman output protocol; formulate 7-day action habits'
                                            },
                                            {
                                                stage: language === 'zh' ? '五階 · 全息通才創造者' : 'Stage 5: Polymath',
                                                badge: '🌌 Lv.5',
                                                color: '#f59e0b',
                                                pattern: language === 'zh' ? '打通跨學科格柵網絡，自主創造全新思維範式' : 'Multidisciplinary synthesis and paradigm creation',
                                                retention: '90%+',
                                                protocol: language === 'zh' ? '跨界綜效穿透：將物理、生物與商業模型跨域融合解題' : 'Cross-domain latticework integration and systemic innovation'
                                            }
                                        ].map((row, idx) => {
                                            const isCurrent = levelInfo.level === (idx + 1);
                                            return (
                                                <tr key={idx} style={{
                                                    borderBottom: '1px solid var(--border-light)',
                                                    background: isCurrent ? 'rgba(0, 131, 143, 0.05)' : 'transparent',
                                                    transition: 'background 0.15s ease'
                                                }}>
                                                    <td style={{ padding: '12px 14px', fontWeight: '800', color: 'var(--text)' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <span style={{
                                                                fontSize: '11px',
                                                                fontWeight: '800',
                                                                padding: '2px 8px',
                                                                borderRadius: '6px',
                                                                background: `${row.color}15`,
                                                                color: row.color,
                                                                border: `1px solid ${row.color}30`
                                                            }}>
                                                                {row.badge}
                                                            </span>
                                                            <span>{row.stage}</span>
                                                            {isCurrent && (
                                                                <span style={{ fontSize: '11px', padding: '1px 6px', borderRadius: '4px', background: 'var(--primary)', color: 'white', fontWeight: '800' }}>
                                                                    {language === 'zh' ? '當前階段' : 'Current'}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '12px 14px', color: 'var(--text-secondary)' }}>
                                                        {row.pattern}
                                                    </td>
                                                    <td style={{ padding: '12px 14px', fontWeight: '800', color: row.color }}>
                                                        {row.retention}
                                                    </td>
                                                    <td style={{ padding: '12px 14px', color: 'var(--text)', fontWeight: '600' }}>
                                                        {row.protocol}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Section: Scholar Knowledge Vault Tabs */}
                    <div style={{ marginBottom: '36px' }}>
                        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px', marginBottom: '20px' }}>
                            {[
                                { id: 'notes', label: { zh: `📝 研讀筆記 (${notesEntries.length})`, en: `📝 Notes (${notesEntries.length})` } },
                                { id: 'bookmarks', label: { zh: `📌 收藏書籤 (${bookmarkedBooksList.length})`, en: `📌 Bookmarks (${bookmarkedBooksList.length})` } },
                                { id: 'read', label: { zh: `✅ 已研讀書目 (${readBooksList.length})`, en: `✅ Read (${readBooksList.length})` } }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        padding: '8px 18px',
                                        borderRadius: '10px',
                                        border: 'none',
                                        background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                                        color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                                        fontWeight: '750',
                                        fontSize: '13px',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {language === 'zh' ? tab.label.zh : tab.label.en}
                                </button>
                            ))}
                        </div>

                        {/* Content for Tabs */}
                        {activeTab === 'notes' && (
                            notesEntries.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
                                    <Edit3 size={36} style={{ opacity: 0.4, marginBottom: '12px' }} />
                                    <p style={{ fontSize: '14px', margin: 0 }}>
                                        {language === 'zh' ? '目前尚無書籍筆記。在任何書籍詳情頁記錄書摘即可在此累積！' : 'No scholar notes yet. Record key insights in book detail pages to collect them here!'}
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                                        <span style={{ fontSize: '13px', fontWeight: '750', color: 'var(--text-secondary)' }}>
                                            {language === 'zh' ? `共收集 ${notesEntries.length} 篇閱讀心得與核心筆記` : `${notesEntries.length} notes collected across books`}
                                        </span>
                                        <button
                                            onClick={handleExportAllNotesAsMarkdown}
                                            style={{
                                                padding: '7px 14px',
                                                borderRadius: '10px',
                                                border: '1px solid var(--border)',
                                                background: 'white',
                                                color: 'var(--primary-dark)',
                                                fontWeight: '750',
                                                fontSize: '12px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                                            }}
                                        >
                                            <Download size={14} />
                                            <span>{language === 'zh' ? '匯出所有筆記 (Markdown)' : 'Export All Notes (MD)'}</span>
                                        </button>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                                        {notesEntries.map(([bookId, noteText]) => {
                                            const book = allBooks.find(b => String(b.id) === String(bookId));
                                            const bookTitle = book ? (language === 'zh' ? (book.title_cn || book.title_en) : (book.title_en || book.title_cn)) : `書籍 #${bookId}`;

                                        return (
                                            <div key={bookId} style={{
                                                background: 'var(--card-bg)',
                                                borderRadius: '16px',
                                                padding: '20px',
                                                border: '1px solid var(--border-light)',
                                                boxShadow: 'var(--card-shadow)',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'space-between'
                                            }}>
                                                <div>
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                        <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary)', background: 'var(--tag-bg)', padding: '2px 8px', borderRadius: '6px' }}>
                                                            {book?.code || 'NOTE'}
                                                        </span>
                                                        <Link to={`/book/${bookId}`} style={{ fontSize: '12px', color: 'var(--primary)', textDecoration: 'none', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '2px' }}>
                                                            <span>查看書籍</span>
                                                            <ArrowRight size={12} />
                                                        </Link>
                                                    </div>
                                                    <h4 style={{ fontSize: '15px', fontWeight: '750', margin: '0 0 10px 0', color: 'var(--text)' }}>
                                                        {bookTitle}
                                                    </h4>
                                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap', margin: 0 }}>
                                                        {noteText}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    </div>
                                </div>
                            )
                        )}

                        {activeTab === 'bookmarks' && (
                            bookmarkedBooksList.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
                                    <Bookmark size={36} style={{ opacity: 0.4, marginBottom: '12px' }} />
                                    <p style={{ fontSize: '14px', margin: 0 }}>
                                        {language === 'zh' ? '目前尚無收藏書籍。' : 'No bookmarked books yet.'}
                                    </p>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                                    {bookmarkedBooksList.map(book => {
                                        const title = language === 'zh' ? (book.title_cn || book.title_en) : (book.title_en || book.title_cn);
                                        return (
                                            <Link key={book.id} to={`/book/${book.id}`} style={{
                                                background: 'var(--card-bg)',
                                                borderRadius: '14px',
                                                padding: '16px',
                                                border: '1px solid var(--border-light)',
                                                textDecoration: 'none',
                                                color: 'inherit',
                                                display: 'flex',
                                                gap: '12px',
                                                alignItems: 'center'
                                            }}>
                                                <img
                                                    src={book.cover_url || `https://img.youtube.com/vi/${book.video_id}/hqdefault.jpg`}
                                                    alt={title}
                                                    style={{ width: '50px', height: '68px', objectFit: 'cover', borderRadius: '8px' }}
                                                />
                                                <div>
                                                    <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary)' }}>{book.code}</div>
                                                    <div style={{ fontSize: '14px', fontWeight: '750', color: 'var(--text)' }}>{title}</div>
                                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{book.author}</div>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )
                        )}

                        {activeTab === 'read' && (
                            readBooksList.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
                                    <BookOpen size={36} style={{ opacity: 0.4, marginBottom: '12px' }} />
                                    <p style={{ fontSize: '14px', margin: 0 }}>
                                        {language === 'zh' ? '目前尚無已完成研讀的書籍。' : 'No completed books yet.'}
                                    </p>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                                    {readBooksList.map(book => {
                                        const title = language === 'zh' ? (book.title_cn || book.title_en) : (book.title_en || book.title_cn);
                                        return (
                                            <Link key={book.id} to={`/book/${book.id}`} style={{
                                                background: 'var(--card-bg)',
                                                borderRadius: '14px',
                                                padding: '16px',
                                                border: '1px solid var(--border-light)',
                                                textDecoration: 'none',
                                                color: 'inherit',
                                                display: 'flex',
                                                gap: '12px',
                                                alignItems: 'center'
                                            }}>
                                                <img
                                                    src={book.cover_url || `https://img.youtube.com/vi/${book.video_id}/hqdefault.jpg`}
                                                    alt={title}
                                                    style={{ width: '50px', height: '68px', objectFit: 'cover', borderRadius: '8px' }}
                                                />
                                                <div>
                                                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#16a34a' }}>✓ COMPLETED</div>
                                                    <div style={{ fontSize: '14px', fontWeight: '750', color: 'var(--text)' }}>{title}</div>
                                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{book.author}</div>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )
                        )}
                    </div>

                    {/* Section: Data Backup & Management */}
                    <div style={{
                        background: 'var(--card-bg)',
                        borderRadius: '20px',
                        padding: '28px',
                        border: '1px solid var(--border-light)',
                        boxShadow: 'var(--card-shadow)'
                    }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text)', margin: '0 0 6px 0' }}>
                            💾 {language === 'zh' ? '本機學習資產備份與管理' : 'Local Data Backup & Management'}
                        </h3>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 20px 0' }}>
                            {language === 'zh' ? '所有等級、筆記、徽章與連勝天數均保存在您的瀏覽器中。隨時匯出備份以利跨裝置同步。' : 'All progress, notes, and badges are stored locally. Export backups to sync across devices.'}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                            <button
                                onClick={exportData}
                                style={{
                                    padding: '10px 18px',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border)',
                                    background: 'white',
                                    color: 'var(--text)',
                                    fontWeight: '700',
                                    fontSize: '13px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}
                            >
                                <Download size={16} />
                                <span>{t('exportData')}</span>
                            </button>

                            <label style={{
                                padding: '10px 18px',
                                borderRadius: '10px',
                                border: '1px solid var(--border)',
                                background: 'var(--card-bg)',
                                color: 'var(--text)',
                                fontWeight: '700',
                                fontSize: '13px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}>
                                <Upload size={16} />
                                <span>{t('importData')}</span>
                                <input type="file" accept=".json" onChange={handleFileUpload} style={{ display: 'none' }} />
                            </label>

                            <button
                                onClick={() => {
                                    if (confirm(language === 'zh' ? '確定要重置所有學習進度與經驗值嗎？此動作無法復原。' : 'Are you sure you want to reset all progress?')) {
                                        resetProgress();
                                    }
                                }}
                                style={{
                                    padding: '10px 18px',
                                    borderRadius: '10px',
                                    border: '1px solid #fecaca',
                                    background: '#fef2f2',
                                    color: '#dc2626',
                                    fontWeight: '700',
                                    fontSize: '13px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    marginLeft: 'auto'
                                }}
                            >
                                <Trash2 size={16} />
                                <span>{t('resetData')}</span>
                            </button>
                        </div>
                    </div>
                </div>
                <SiteFooter />
            </div>
        </div>

        <BottomNavbar />
    </div>
);
}
