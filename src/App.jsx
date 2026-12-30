import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { SUBJECT_MAP } from './data/higherEducation/taxonomy';
import { LanguageProvider } from './context/LanguageContext';
import { GamificationProvider } from './context/GamificationContext';
import { ReadingSettingsProvider } from './context/ReadingSettingsContext';
import RandomDiscoveryModal from './components/RandomDiscoveryModal';
import DailyCapsuleModal from './components/DailyCapsuleModal';
import LevelUpModal from './components/LevelUpModal';
import ReadingSettingsModal from './components/ReadingSettingsModal';
import GlobalCommandPalette from './components/GlobalCommandPalette';
import DeepFlowTimerModal from './components/DeepFlowTimerModal';
import { useReadingSettings } from './context/ReadingSettingsContext';

import Home from './pages/Home';
import NotFound from './pages/NotFound';

// 首頁以外的頁面各自分包，進入時才下載
const Library = lazy(() => import('./pages/Library'));
const Universe = lazy(() => import('./pages/Universe'));
const Quests = lazy(() => import('./pages/Quests'));
const Profile = lazy(() => import('./pages/Profile'));
const BookDetail = lazy(() => import('./pages/BookDetail'));
const Popular = lazy(() => import('./pages/Popular'));
const Trends = lazy(() => import('./pages/Trends'));
const Authors = lazy(() => import('./pages/Authors'));
const AuthorDetail = lazy(() => import('./pages/AuthorDetail'));
const LearningScience = lazy(() => import('./pages/LearningScience'));
const HigherEducation = lazy(() => import('./pages/HigherEducation'));
const HigherEducationDept = lazy(() => import('./pages/HigherEducationDept'));
const HigherEducationSubject = lazy(() => import('./pages/HigherEducationSubject'));
const Polyglot = lazy(() => import('./pages/Polyglot'));
const PolyglotLanguage = lazy(() => import('./pages/PolyglotLanguage'));
const PolyglotMethods = lazy(() => import('./pages/PolyglotMethods'));
const PolyglotKnowledge = lazy(() => import('./pages/PolyglotKnowledge'));
const HigherEducationChapter = lazy(() => import('./pages/HigherEducationChapter'));
const schoolPage = (name) => lazy(() => import('./pages/HigherEducationSchools').then(m => ({ default: m[name] })));
const SchoolList = schoolPage('SchoolList');
const SchoolDetail = schoolPage('SchoolDetail');
const SavedCourses = schoolPage('SavedCourses');

function SubjectRedirect() {
  const { subjectId, chapter } = useParams();
  const subject = SUBJECT_MAP[subjectId];
  if (!subject) return <NotFound />;
  const base = `/higher-education/${subject.dept.id}/${subjectId}`;
  return <Navigate to={chapter ? `${base}/${chapter}` : base} replace />;
}

function AppContent() {
  const { isSearchOpen, setIsSearchOpen, isTimerOpen, setIsTimerOpen } = useReadingSettings();

  return (
    <BrowserRouter basename="/wlearn">
      <Suspense fallback={<div role="status" style={{ padding: '40vh 0', textAlign: 'center', color: 'var(--text-muted)' }}>載入中</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/higher-education" element={<HigherEducation />} />
        <Route path="/higher-education/schools" element={<SchoolList />} />
        <Route path="/higher-education/schools/:schoolId" element={<SchoolDetail />} />
        <Route path="/higher-education/saved" element={<SavedCourses />} />
        <Route path="/higher-education/subject/:subjectId" element={<SubjectRedirect />} />
        <Route path="/higher-education/subject/:subjectId/:chapter" element={<SubjectRedirect />} />
        <Route path="/higher-education/:deptId" element={<HigherEducationDept />} />
        <Route path="/higher-education/:deptId/:subjectId" element={<HigherEducationSubject />} />
        <Route path="/polyglot" element={<Polyglot />} />
        <Route path="/polyglot/methods" element={<PolyglotMethods />} />
        <Route path="/polyglot/knowledge" element={<PolyglotKnowledge />} />
        <Route path="/polyglot/:langId" element={<PolyglotLanguage />} />
        <Route path="/higher-education/:deptId/:subjectId/:chapter" element={<HigherEducationChapter />} />
        <Route path="/library" element={<Library />} />
        <Route path="/learning-science" element={<LearningScience />} />
        <Route path="/framework" element={<LearningScience />} />
        <Route path="/universe" element={<Universe />} />
        <Route path="/quests" element={<Quests />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/author/:id" element={<AuthorDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>

      {/* Global Gamification & Reading Modals */}
      <RandomDiscoveryModal />
      <DailyCapsuleModal />
      <LevelUpModal />
      <ReadingSettingsModal />
      <GlobalCommandPalette isOpen={isSearchOpen} onOpen={() => setIsSearchOpen(true)} onClose={() => setIsSearchOpen(false)} />
      <DeepFlowTimerModal isOpen={isTimerOpen} onClose={() => setIsTimerOpen(false)} />
    </BrowserRouter>
  );
}

function App() {
  return (
    <LanguageProvider>
      <ReadingSettingsProvider>
        <GamificationProvider>
          <AppContent />
        </GamificationProvider>
      </ReadingSettingsProvider>
    </LanguageProvider>
  );
}

export default App;
