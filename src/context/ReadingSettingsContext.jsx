import React, { createContext, useContext, useState, useEffect } from 'react';

const ReadingSettingsContext = createContext(null);

const STORAGE_KEY = 'welearn_reading_settings_v2';

export const THEME_MODES = {
    forest: {
        id: 'forest',
        nameZh: '晨曦松綠 (預設亮色)',
        nameEn: 'Luminous Sage',
        bg: '#f5f9f6',
        bgGradient: 'linear-gradient(180deg, #f8fbf9 0%, #edf4ef 100%)',
        cardBg: '#ffffff',
        text: '#16241c',
        textSecondary: '#3f5146',
        textMuted: '#687b6f',
        border: '#d6e3da',
        primary: '#235d40',
        primaryLight: '#367a57',
        accent: '#c47424',
        previewColor: '#235d40'
    },
    warm: {
        id: 'warm',
        nameZh: '暖紙羊皮 (護眼)',
        nameEn: 'Warm Paper',
        bg: '#fbf7ee',
        bgGradient: 'linear-gradient(to bottom, #fcf8f0 0%, #f4eee2 100%)',
        cardBg: '#fffdfa',
        text: '#2c241d',
        textSecondary: '#5c4e43',
        textMuted: '#8d7c6f',
        border: '#e8dcce',
        primary: '#854d0e',
        primaryLight: '#a16207',
        accent: '#c2410c',
        previewColor: '#d97706'
    },
    eink: {
        id: 'eink',
        nameZh: '水墨紙屏 (極簡)',
        nameEn: 'E-Ink Paper',
        bg: '#f4f4f2',
        bgGradient: 'linear-gradient(to bottom, #f6f6f4 0%, #eaeae8 100%)',
        cardBg: '#ffffff',
        text: '#171717',
        textSecondary: '#404040',
        textMuted: '#737373',
        border: '#d4d4d4',
        primary: '#262626',
        primaryLight: '#525252',
        accent: '#525252',
        previewColor: '#404040'
    },
    pure: {
        id: 'pure',
        nameZh: '澄澈雅白 (明亮)',
        nameEn: 'Pure Slate',
        bg: '#f8fafc',
        bgGradient: 'linear-gradient(to bottom, #ffffff 0%, #f1f5f9 100%)',
        cardBg: '#ffffff',
        text: '#0f172a',
        textSecondary: '#334155',
        textMuted: '#64748b',
        border: '#e2e8f0',
        primary: '#2563eb',
        primaryLight: '#3b82f6',
        accent: '#0d9488',
        previewColor: '#3b82f6'
    },
    night: {
        id: 'night',
        nameZh: '星夜深邃 (暗黑)',
        nameEn: 'Deep Night',
        bg: '#121614',
        bgGradient: 'linear-gradient(to bottom, #141a16 0%, #0d120f 100%)',
        cardBg: '#1a221e',
        text: '#e6ede8',
        textSecondary: '#b1c4b8',
        textMuted: '#768c7e',
        border: '#2a3b30',
        primary: '#4ade80',
        primaryLight: '#86efac',
        accent: '#fbbf24',
        previewColor: '#10b981'
    }
};

export const FONT_SIZES = {
    xs: { id: 'xs', label: '緊湊', scale: 0.88, basePx: 14 },
    sm: { id: 'sm', label: '小巧', scale: 0.94, basePx: 15 },
    base: { id: 'base', label: '舒適', scale: 1.0, basePx: 16 },
    lg: { id: 'lg', label: '清晰', scale: 1.14, basePx: 18.2 },
    xl: { id: 'xl', label: '特大', scale: 1.30, basePx: 20.8 }
};

const DEFAULT_SETTINGS = {
    theme: 'forest',
    fontSize: 'base',
    lineSpacing: 'normal', // 'normal' (1.65) or 'relaxed' (1.9)
    fontFamily: 'sans', // 'sans' or 'serif'
    contentWidth: 'normal' // 'normal' (max 880px) or 'wide' (full)
};

export function ReadingSettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
            }
        } catch {
            // fallback
        }
        return DEFAULT_SETTINGS;
    });

    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isTimerOpen, setIsTimerOpen] = useState(false);

    // Global keyboard shortcut for Ctrl+K / Cmd+K
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setIsSearchOpen(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Sync settings to localStorage and DOM root
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (e) {
            console.error('Failed to save reading settings', e);
        }

        const root = document.documentElement;
        const currentTheme = THEME_MODES[settings.theme] || THEME_MODES.forest;
        const currentFont = FONT_SIZES[settings.fontSize] || FONT_SIZES.base;

        root.setAttribute('data-theme', settings.theme);
        root.setAttribute('data-font-size', settings.fontSize);
        root.setAttribute('data-font-family', settings.fontFamily);
        root.setAttribute('data-line-spacing', settings.lineSpacing);

        // Apply CSS Variables directly for instant response
        root.style.setProperty('--bg', currentTheme.bg);
        root.style.setProperty('--bg-gradient', currentTheme.bgGradient);
        root.style.setProperty('--card-bg', currentTheme.cardBg);
        root.style.setProperty('--text', currentTheme.text);
        root.style.setProperty('--text-secondary', currentTheme.textSecondary);
        root.style.setProperty('--text-muted', currentTheme.textMuted);
        root.style.setProperty('--border', currentTheme.border);
        root.style.setProperty('--primary', currentTheme.primary);
        root.style.setProperty('--primary-light', currentTheme.primaryLight);
        root.style.setProperty('--accent', currentTheme.accent);

        // Font scaling
        root.style.setProperty('--reading-font-scale', `${currentFont.scale}`);
        root.style.setProperty('--reading-font-base', `${currentFont.basePx}px`);
        root.style.fontSize = `${currentFont.basePx}px`;
        root.style.setProperty(
            '--reading-line-height',
            settings.lineSpacing === 'relaxed' ? '1.9' : '1.68'
        );
        root.style.setProperty(
            '--reading-font-family',
            settings.fontFamily === 'serif'
                ? `'Noto Serif TC', 'Songti TC', 'SimSun', Georgia, serif`
                : `'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif`
        );
    }, [settings]);

    const setTheme = (themeId) => {
        if (THEME_MODES[themeId]) {
            setSettings(prev => ({ ...prev, theme: themeId }));
        }
    };

    const setFontSize = (sizeId) => {
        if (FONT_SIZES[sizeId]) {
            setSettings(prev => ({ ...prev, fontSize: sizeId }));
        }
    };

    const increaseFontSize = () => {
        const order = ['xs', 'sm', 'base', 'lg', 'xl'];
        const currentIdx = order.indexOf(settings.fontSize);
        if (currentIdx < order.length - 1) {
            setFontSize(order[currentIdx + 1]);
        }
    };

    const decreaseFontSize = () => {
        const order = ['xs', 'sm', 'base', 'lg', 'xl'];
        const currentIdx = order.indexOf(settings.fontSize);
        if (currentIdx > 0) {
            setFontSize(order[currentIdx - 1]);
        }
    };

    const toggleLineSpacing = () => {
        setSettings(prev => ({
            ...prev,
            lineSpacing: prev.lineSpacing === 'relaxed' ? 'normal' : 'relaxed'
        }));
    };

    const toggleFontFamily = () => {
        setSettings(prev => ({
            ...prev,
            fontFamily: prev.fontFamily === 'serif' ? 'sans' : 'serif'
        }));
    };

    const toggleContentWidth = () => {
        setSettings(prev => ({
            ...prev,
            contentWidth: prev.contentWidth === 'wide' ? 'normal' : 'wide'
        }));
    };

    const resetSettings = () => {
        setSettings(DEFAULT_SETTINGS);
    };

    return (
        <ReadingSettingsContext.Provider
            value={{
                settings,
                setTheme,
                setFontSize,
                increaseFontSize,
                decreaseFontSize,
                toggleLineSpacing,
                toggleFontFamily,
                toggleContentWidth,
                resetSettings,
                isSettingsOpen,
                setIsSettingsOpen,
                isSearchOpen,
                setIsSearchOpen,
                isTimerOpen,
                setIsTimerOpen
            }}
        >
            {children}
        </ReadingSettingsContext.Provider>
    );
}

export function useReadingSettings() {
    const context = useContext(ReadingSettingsContext);
    if (!context) {
        throw new Error('useReadingSettings must be used within a ReadingSettingsProvider');
    }
    return context;
}
