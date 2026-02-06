
import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { TRANSLATIONS, CONTACT_NUMBER, WHATSAPP_LINK } from '../constants';
import { Language } from '../types';
import Logo from './Logo';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('appointment');
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background with abstract shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-20 w-1/3 h-1/3 bg-orange-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 left-20 w-1/4 h-1/4 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
        {/* Large Decorative Logo Watermark */}
        <div className="absolute -right-20 bottom-0 opacity-5 -rotate-12 pointer-events-none">
          <Logo size={400} className="w-auto h-auto" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-orange-50 border border-orange-100 rounded-full text-primary font-semibold text-sm animate-bounce">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Trusted Local Service Center</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary leading-tight">
              {t.hero_title}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              {t.hero_subtitle}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-green-200 transition-all transform hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.cta_whatsapp}</span>
              </a>
              
              <a
                href={`tel:${CONTACT_NUMBER.replace(/\s/g, '')}`}
                className="flex items-center space-x-2 bg-secondary hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1"
              >
                <Phone className="w-5 h-5" />
                <span>{t.cta_call}</span>
              </a>

              <a
                href="#appointment"
                onClick={handleBookClick}
                className="flex items-center space-x-2 bg-white border-2 border-primary text-primary hover:bg-orange-50 px-8 py-4 rounded-xl font-bold transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>{t.cta_book}</span>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://d1xx0c244jch9c.cloudfront.net/wp-content/uploads/2025/11/Maha-e-Seva-Kendra-strike-.jpg" 
                alt="Maha E Setu Suvidha Kendra Office" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white flex items-center space-x-3">
                <Logo size={48} className="bg-white rounded-lg p-1" />
                <div>
                  <p className="text-xl font-bold">Serving Erandol</p>
                  <p className="text-sm opacity-80">Jalgaon District, Maharashtra</p>
                </div>
              </div>
            </div>
            {/* Background decorative square */}
            <div className="absolute -top-6 -left-6 w-full h-full bg-primary/10 -z-10 rounded-2xl transform -rotate-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
