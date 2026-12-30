import React from 'react';
import { Moon, Palette, Sun } from 'lucide-react';
import { useReadingSettings } from '../context/ReadingSettingsContext';
import { useLanguage } from '../context/LanguageContext';

export default function ReadingComfortControls({ compact = false }) {
    const {
        settings,
        setTheme,
        increaseFontSize,
        decreaseFontSize,
        setIsSettingsOpen
    } = useReadingSettings();
    const { language } = useLanguage();
    const isZh = language === 'zh';
    const isNight = settings.theme === 'night';

    const toggleNight = () => {
        setTheme(isNight ? 'forest' : 'night');
    };

    if (compact) {
        return (
            <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                background: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '2px 5px'
            }}>
                <button
                    type="button"
                    onClick={decreaseFontSize}
                    title={isZh ? '縮小字體' : 'Decrease font size'}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        padding: '4px 6px',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '750'
                    }}
                >
                    A-
                </button>
                <div style={{ width: '1px', height: '12px', background: 'var(--border)' }} />
                <button
                    type="button"
                    onClick={increaseFontSize}
                    title={isZh ? '放大字體' : 'Increase font size'}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        padding: '4px 6px',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        fontSize: '13.5px',
                        fontWeight: '750'
                    }}
                >
                    A+
                </button>
                <div style={{ width: '1px', height: '12px', background: 'var(--border)' }} />
                <button
                    type="button"
                    onClick={toggleNight}
                    title={isZh ? (isNight ? '切換為日間墨綠模式' : '切換為星夜深邃暗黑模式') : 'Toggle dark mode'}
                    aria-label={isZh ? '切換日夜主題' : 'Toggle dark mode'}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: isNight ? 'var(--accent)' : 'var(--text-secondary)',
                        padding: '4px 6px',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    {isNight ? <Sun size={14} /> : <Moon size={14} />}
                </button>
                <div style={{ width: '1px', height: '12px', background: 'var(--border)' }} />
                <button
                    type="button"
                    onClick={() => setIsSettingsOpen(true)}
                    title={isZh ? '閱讀舒適度設定 (5種色調/字型/行距/版寬)' : 'Reading preferences'}
                    aria-label={isZh ? '閱讀舒適度設定' : 'Reading preferences'}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        padding: '4px 6px',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <Palette size={14} />
                </button>
            </div>
        );
    }

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '4px 8px'
        }}>
            <button
                type="button"
                onClick={decreaseFontSize}
                title={isZh ? '縮小字體 (A-)' : 'Decrease font'}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    padding: '4px 6px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '750'
                }}
            >
                A-
            </button>

            <span style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontWeight: '700',
                padding: '0 2px',
                userSelect: 'none'
            }}>
                {settings.fontSize.toUpperCase()}
            </span>

            <button
                type="button"
                onClick={increaseFontSize}
                title={isZh ? '放大字體 (A+)' : 'Increase font'}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    padding: '4px 6px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '750'
                }}
            >
                A+
            </button>

            <div style={{ width: '1px', height: '14px', background: 'var(--border)', margin: '0 2px' }} />

            <button
                type="button"
                onClick={toggleNight}
                title={isZh ? (isNight ? '切換日間模式' : '切換星夜模式') : 'Toggle dark mode'}
                style={{
                    background: 'none',
                    border: 'none',
                    color: isNight ? 'var(--accent)' : 'var(--text-secondary)',
                    padding: '4px 6px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center'
                }}
            >
                {isNight ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                style={{
                    background: 'var(--sidebar-active)',
                    border: 'none',
                    color: 'var(--primary)',
                    padding: '5px 9px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    fontWeight: '700'
                }}
            >
                <Palette size={13} />
                <span className="hidden sm:inline">{isZh ? '閱讀設定' : 'Reader'}</span>
            </button>
        </div>
    );
}
