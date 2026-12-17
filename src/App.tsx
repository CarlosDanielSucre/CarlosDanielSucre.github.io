import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { LifecycleSection } from './components/LifecycleSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { Language, PROFILE } from './data/portfolio';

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

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="bg-blueprint-grid relative min-h-screen bg-[#090B10] text-slate-100">
      <div className="bg-radial-glow pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <Navbar lang={lang} onToggleLang={setLang} />
        <main>
          <Hero lang={lang} copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
          <LifecycleSection lang={lang} />
          <ExperienceSection lang={lang} />
          <ProjectsSection lang={lang} />
          <StackSection lang={lang} />
        </main>
        <ContactFooter lang={lang} copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
      </div>
    </div>
  );
}

export default App;
