import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SectionPages } from './components/SectionPages';
import { Language } from './data/siteData';

const STORAGE_KEY = 'carlos_portfolio_lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'pt';
}

function getHashRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '') return '/';
  return hash.startsWith('/') ? hash : `/${hash}`;
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [route, setRoute] = useState<string>(getHashRoute);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = normalized;
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen space-y-24 bg-neutral-950 p-8 pb-20 text-neutral-100 sm:p-16 lg:p-20">
      <Header lang={lang} onToggleLang={setLang} route={route} onNavigate={navigate} />
      <main id="main-content">
        {route === '/' ? (
          <HomeView lang={lang} onNavigate={navigate} />
        ) : (
          <SectionPages route={route} lang={lang} onNavigate={navigate} />
        )}
      </main>
      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}

export default App;
