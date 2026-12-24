import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import GlobalHeader from '../GlobalHeader';
import BottomNavbar from '../BottomNavbar';
import '../../styles/higher-ed.css';

// 高等教育各頁共用外框：頁首、麵包屑、底部導覽
export default function PageShell({ title, crumbs = [], children }) {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const previous = document.title;
        document.title = `${title}｜WeLearn`;
        return () => { document.title = previous; };
    }, [title]);

    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
    }, [pathname, hash]);

    return (
        <div className="he-page">
            <GlobalHeader />
            <main className="he-main">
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
            <BottomNavbar />
        </div>
    );
}
