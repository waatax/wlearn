// 全站導覽的唯一設定來源：頁首、底部導覽列、側邊欄與快速搜尋都從這裡讀取。
import {
    Home, GraduationCap, BookOpen, Brain, Compass, Trophy, Flame, TrendingUp, Users, User, Library, School, LayoutGrid, Languages, Map, Lightbulb, AudioLines,
} from 'lucide-react';

export const NAV_SECTIONS = [
    { id: 'home', path: '/', icon: Home, zh: '首頁', en: 'Home' },
    {
        id: 'higher-education', path: '/higher-education', icon: GraduationCap, zh: '高等教育', en: 'Higher Education',
        children: [
            { path: '/higher-education', icon: LayoutGrid, zh: '系所與科目', en: 'Departments', exact: true },
            { path: '/higher-education/schools', icon: School, zh: '大學', en: 'Universities' },
            { path: '/higher-education/saved', icon: Library, zh: '已存課程', en: 'Saved courses' },
        ],
    },
    {
        id: 'polyglot', path: '/polyglot', icon: Languages, zh: 'Polyglot', en: 'Polyglot',
        children: [
            { path: '/polyglot', icon: Map, zh: '語言地圖', en: 'Language map', exact: true },
            { path: '/polyglot/methods', icon: Lightbulb, zh: '學習方法', en: 'Methods' },
            { path: '/polyglot/knowledge', icon: AudioLines, zh: '語言知識', en: 'How languages work' },
        ],
    },
    {
        id: 'library', path: '/library', icon: BookOpen, zh: '說書庫', en: 'Books',
        match: ['/library', '/book/', '/popular', '/trends', '/author'],
        children: [
            { path: '/library', icon: BookOpen, zh: '全部書籍', en: 'All books' },
            { path: '/popular', icon: Flame, zh: '熱門榜單', en: 'Popular' },
            { path: '/trends', icon: TrendingUp, zh: '趨勢分析', en: 'Trends' },
            { path: '/authors', icon: Users, zh: '名家作者', en: 'Authors' },
        ],
    },
    { id: 'science', path: '/learning-science', icon: Brain, zh: '學習科學', en: 'Learning Science', match: ['/learning-science', '/framework'] },
    { id: 'universe', path: '/universe', icon: Compass, zh: '知識宇宙', en: 'Multiverse' },
    {
        id: 'me', path: '/quests', icon: Trophy, zh: '我的學習', en: 'My Learning', match: ['/quests', '/profile'],
        children: [
            { path: '/quests', icon: Trophy, zh: '修行任務', en: 'Quests' },
            { path: '/profile', icon: User, zh: '學者名片', en: 'Passport' },
        ],
    },
];

export const isSectionActive = (section, pathname) => {
    if (section.path === '/') return pathname === '/';
    return (section.match || [section.path]).some(p => pathname.startsWith(p));
};

export const isPageActive = (page, pathname) =>
    page.exact ? pathname === page.path : pathname.startsWith(page.path);

export const label = (item, language) => (language === 'zh' ? item.zh : item.en);
