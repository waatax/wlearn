import { useGamification } from '../context/GamificationContext';
import { useLanguage } from '../context/LanguageContext';
import { Flame, Sparkles, Gift, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GamificationHUD() {
    const {
        state,
        levelInfo,
        isCheckedInToday,
        checkIn,
        claimDailyCapsule,
        openModal,
        expNotification
    } = useGamification();
    const { language, t } = useLanguage();
    const titleText = language === 'zh' ? levelInfo.title.zh : levelInfo.title.en;

    return (
        <>
            {/* Floating EXP Toast Notification */}
            {expNotification && (
                <div style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    zIndex: 9999,
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    color: '#f8fafc',
                    padding: '10px 18px',
                    borderRadius: '16px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    backdropFilter: 'blur(12px)',
                    maxWidth: 'calc(100vw - 40px)'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                        color: '#78350f',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '13px',
                        flexShrink: 0,
                        boxShadow: '0 0 10px rgba(245, 158, 11, 0.5)'
                    }}>
                        ⚡
                    </div>
                    <div>
                        <div style={{ fontWeight: '800', fontSize: '14px', color: '#fef08a' }}>
                            +{expNotification.amount} EXP
                        </div>
                        <div style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: 1.2 }}>
                            {expNotification.reason || '獲得智慧修煉經驗！'}
                        </div>
                    </div>
                </div>
            )}

            {/* Theme-aware HUD Status Bar */}
            <div className="hud-container" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                background: 'var(--card-bg)',
                padding: '3px 7px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                flexWrap: 'nowrap'
            }}>
                {/* Level & Rank Badge */}
                <Link to="/quests" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    textDecoration: 'none',
                    color: 'inherit',
                    padding: '3px 6px',
                    borderRadius: '8px',
                    background: 'var(--sidebar-active)',
                    transition: 'all 0.2s ease',
                    flexShrink: 0
                }} title={t('questsCenter')}>
                    <div style={{
                        background: 'var(--primary)',
                        color: 'var(--on-primary)',
                        fontWeight: '850',
                        fontSize: '11px',
                        padding: '2px 7px',
                        borderRadius: '6px',
                        letterSpacing: '0.02em'
                    }}>
                        Lv.{levelInfo.level}
                    </div>
                    <div className="hud-level-text" style={{ display: 'flex', flexDirection: 'column', minWidth: '58px' }}>
                        <div style={{ fontSize: '11px', fontWeight: '750', color: 'var(--text)', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                            {titleText}
                        </div>
                        <div style={{
                            width: '100%',
                            height: '3px',
                            background: 'var(--border-light)',
                            borderRadius: '2px',
                            marginTop: '3px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                width: `${levelInfo.percentage}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                                borderRadius: '2px'
                            }} />
                        </div>
                    </div>
                </Link>

                {/* Streak Counter */}
                <button
                    type="button"
                    onClick={checkIn}
                    disabled={isCheckedInToday}
                    title={isCheckedInToday ? t('checkedIn') : t('checkIn')}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 8px',
                        borderRadius: '8px',
                        border: isCheckedInToday ? '1px solid var(--border-light)' : 'none',
                        cursor: isCheckedInToday ? 'default' : 'pointer',
                        background: isCheckedInToday
                            ? 'var(--surface-subtle)'
                            : 'linear-gradient(135deg, #f97316, #ea580c)',
                        color: isCheckedInToday ? 'var(--accent)' : '#ffffff',
                        fontWeight: '750',
                        fontSize: '11px',
                        flexShrink: 0
                    }}
                >
                    <Flame size={13} color={isCheckedInToday ? 'var(--accent)' : '#ffffff'} fill={isCheckedInToday ? 'var(--accent)' : '#ffffff'} />
                    <span>{state.streak || 0}</span>
                    {isCheckedInToday && <CheckCircle2 size={11} color="var(--accent)" />}
                </button>

                {/* Wisdom Inspiration Capsule Trigger */}
                <button
                    type="button"
                    onClick={claimDailyCapsule}
                    title={t('wisdomCapsule')}
                    style={{
                        background: 'var(--surface-subtle)',
                        border: '1px solid var(--border-light)',
                        color: 'var(--primary)',
                        borderRadius: '8px',
                        padding: '4px 8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        fontWeight: '750',
                        fontSize: '11px',
                        flexShrink: 0
                    }}
                >
                    <Gift size={13} />
                    <span className="hud-btn-text">{language === 'zh' ? '錦囊' : 'Seed'}</span>
                </button>

                {/* 星際隨機漫遊 (Serendipity Random Pick) */}
                <button
                    type="button"
                    onClick={() => openModal('random_discovery')}
                    title={t('serendipityPick')}
                    style={{
                        background: 'var(--surface-subtle)',
                        border: '1px solid var(--border-light)',
                        color: 'var(--accent)',
                        borderRadius: '8px',
                        padding: '4px 8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        fontWeight: '750',
                        fontSize: '11px',
                        flexShrink: 0
                    }}
                >
                    <Sparkles size={13} />
                    <span className="hud-btn-text">{language === 'zh' ? '漫遊' : 'Pick'}</span>
                </button>
            </div>
        </>
    );
}
