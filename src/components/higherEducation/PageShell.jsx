import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import GlobalHeader from '../GlobalHeader';
import BottomNavbar from '../BottomNavbar';
import SiteFooter from '../SiteFooter';
import { useReadingSettings } from '../../context/ReadingSettingsContext';
import '../../styles/higher-ed.css';

// 全站標準星象館外框：頁首、麵包屑、寬版支援、頁尾與底部導覽
export default function PageShell({ title, crumbs = [], progress = null, children }) {
    const { pathname, hash } = useLocation();
    const { settings } = useReadingSettings();
    const isWide = settings?.contentWidth === 'wide';

    useEffect(() => {
        const previous = document.title;
        document.title = `${title}｜WeLearn 知識宇宙`;
        return () => { document.title = previous; };
    }, [title]);

    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
    }, [pathname, hash]);

    return (
        <div className={`he-page${isWide ? ' is-wide' : ''}`}>
            {typeof progress === 'number' && (
                <div className="wl-reading-progress" aria-hidden="true">
                    <div className="wl-reading-progress__bar" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
                </div>
            )}
            <GlobalHeader />
            <main className="he-main animate-fade-in">
                {crumbs.length > 0 && (
                    <nav className="he-crumbs" aria-label="breadcrumb">
                        {crumbs.map(c => (
                            <React.Fragment key={c.to}>
                                <Link to={c.to}>{c.label}</Link>
                                <ChevronRight size={13} aria-hidden="true" />
                            </React.Fragment>
                        ))}
                        <span aria-current="page">{title}</span>
                    </nav>
                )}
                {children}
            </main>
            <SiteFooter />
            <BottomNavbar />
        </div>
    );
}
