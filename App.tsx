
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Appointment from './components/Appointment';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FloatingShare from './components/FloatingShare';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('mr');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Detect preferred language and handle keyboard shortcuts
  useEffect(() => {
    const savedLang = localStorage.getItem('site-lang') as Language;
    if (savedLang) {
      setLang(savedLang);
    }
    
    // Check if already authenticated as admin
    const auth = sessionStorage.getItem('admin_authenticated');
    if (auth === 'true') {
      setIsAdminMode(true);
    }

    // Secret keyboard shortcut: Ctrl + Alt + A
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsLoginOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLangChange = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('site-lang', newLang);
  };

  const handleAdminLogin = (pass: string) => {
    sessionStorage.setItem('admin_authenticated', 'true');
    setIsAdminMode(true);
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authenticated');
    setIsAdminMode(false);
  };

  return (
    <div className="min-h-screen">
      <Header currentLang={lang} onLangChange={handleLangChange} />
      
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Services lang={lang} />
        <Appointment lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer onAdminClick={() => setIsLoginOpen(true)} />
      
      <FloatingWhatsApp />
      <FloatingShare />

      {/* Admin Modals */}
      {isLoginOpen && !isAdminMode && (
        <AdminLogin onLogin={handleAdminLogin} onClose={() => setIsLoginOpen(false)} />
      )}
      
      {isAdminMode && (
        <AdminPanel onLogout={handleLogout} />
      )}
      
      {/* Schema.org meta information for SEO can be found in index.html */}
    </div>
  );
};

export default App;
