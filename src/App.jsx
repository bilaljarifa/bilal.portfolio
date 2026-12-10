import { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import HomeAbout from './components/HomeAbout';
import ProjectOverview from './components/ProjectOverview';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import en from './locales/en';
import fr from './locales/fr';

const translations = { en, fr };
const Skills = lazy(() => import('./pages/Skills'));
const languageKey = 'portfolio-language';

function getSavedLanguage() {
  try {
    return window.localStorage.getItem(languageKey) === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

function App() {
  const [darkMode, setDarkMode] = useState(() => document.documentElement.classList.contains('dark'));
  const [language, setLanguage] = useState(getSavedLanguage);
  const copy = translations[language];

  function toggleDarkMode() {
    const next = !darkMode;
    document.documentElement.classList.toggle('dark', next);
    setDarkMode(next);
    try {
      window.localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
    } catch {
      // The theme control still works when storage is unavailable.
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.title;
    try {
      window.localStorage.setItem(languageKey, language);
    } catch {
      // The language selector still works when storage is unavailable.
    }
  }, [language, copy.title]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar
          copy={copy.nav}
          language={language}
          onLanguageChange={setLanguage}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <main className="flex-1">
          <PageTransition language={language}>
          <Routes>
            <Route
              path="/"
              element={(
                <>
                  <Home copy={copy.home} hire={copy.nav.hire} />
                  <ProjectOverview language={language} projects={copy.work.projects} />
                  <HomeAbout copy={copy.about} />
                </>
              )}
            />
            <Route path="/about" element={<About language={language} />} />
            <Route path="/skills" element={
              <Suspense fallback={<div className="mx-auto min-h-screen max-w-7xl px-6 pt-32" role="status">{copy.nav.skills}</div>}>
                <Skills language={language} />
              </Suspense>
            } />
            <Route path="/work" element={<Work copy={copy.work} />} />
            <Route path="/experience" element={<Experience language={language} />} />
            <Route
              path="/contact"
              element={<Contact language={language} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </PageTransition>
        </main>
        <Footer language={language} />
      </div>
    </BrowserRouter>
  );
}

export default App;
