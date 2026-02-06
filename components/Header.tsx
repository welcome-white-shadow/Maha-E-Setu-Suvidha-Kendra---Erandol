
import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { BUSINESS_NAME, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import Logo from './Logo';
import { scrollToSection } from '../utils/scroll';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ currentLang, onLangChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = TRANSLATIONS[currentLang];

  const navLinks = [
    { id: "home", label: t.nav_home },
    { id: "about", label: t.nav_about },
    { id: "services", label: t.nav_services },
    { id: "contact", label: t.nav_contact },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="flex items-center space-x-3 group"
            >
              <Logo className="w-10 h-10 group-hover:scale-110 transition-transform duration-300" />
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold text-secondary tracking-tight leading-tight">
                  {BUSINESS_NAME}
                </span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  Erandol • Jalgaon District
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-gray-700 hover:text-primary font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
              {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLangChange(lang)}
                  className={`px-3 py-1 rounded text-sm font-bold transition-all ${
                    currentLang === lang 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <div className="flex bg-gray-100 p-1 rounded-md">
                <button
                    onClick={() => onLangChange(currentLang === 'mr' ? 'en' : 'mr')}
                    className="flex items-center text-xs font-bold px-2 py-1 text-secondary"
                >
                    <Globe className="w-3 h-3 mr-1" />
                    {currentLang === 'en' ? 'मराठी' : 'EN'}
                </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-orange-50 rounded-md"
              >
                {link.label}
              </a>
            ))}
            <div className="flex justify-around p-4 border-t border-gray-50">
                {(['mr', 'hi', 'en'] as Language[]).map((lang) => (
                    <button
                        key={lang}
                        onClick={() => {
                            onLangChange(lang);
                            setIsOpen(false);
                        }}
                        className={`px-4 py-2 rounded-lg text-sm font-bold ${
                            currentLang === lang ? 'bg-primary text-white' : 'text-gray-500 bg-gray-100'
                        }`}
                    >
                        {lang === 'en' ? 'English' : lang === 'mr' ? 'मराठी' : 'हिंदी'}
                    </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
