import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { NAV_SECTIONS, isSectionActive, label } from '../lib/navigation';

// 手機底部導覽：知識宇宙改由頁首選單進入，保留五個主要分區。
const ITEMS = NAV_SECTIONS.filter(s => s.id !== 'universe');

export default function BottomNavbar() {
    const { pathname } = useLocation();
    const { language } = useLanguage();

    return (
        <nav className="bottom-navbar site-bottom-nav" aria-label={language === 'zh' ? '主要導覽' : 'Main navigation'}>
            {ITEMS.map(item => {
                const active = isSectionActive(item, pathname);
                const Icon = item.icon;
                return (
                    <Link key={item.id} to={item.path} className={active ? 'is-active' : ''} aria-current={active ? 'page' : undefined}>
                        <span className="site-bottom-nav__icon"><Icon size={19} /></span>
                        <span>{label(item, language)}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
