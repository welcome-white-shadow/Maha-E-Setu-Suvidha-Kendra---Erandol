
import React from 'react';
import { BUSINESS_NAME, OWNER_NAME } from '../constants';
import Logo from './Logo';
import { scrollToSection } from '../utils/scroll';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-secondary text-white pt-16 pb-8 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Logo size={48} className="bg-white rounded-xl p-1" />
              <h3 className="text-2xl font-bold">{BUSINESS_NAME}</h3>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Empowering citizens of Erandol and Jalgaon with fast, reliable, and verified government services. We bridge the digital divide with transparency and efficiency.
            </p>
            <div 
              className="p-4 bg-white/5 rounded-xl border border-white/10 cursor-default group"
              onDoubleClick={onAdminClick}
              title="Authorized Access Area"
            >
              <p className="text-xs text-blue-300 mb-1 uppercase tracking-wider font-bold">Proprietor</p>
              <p className="text-lg font-semibold text-white group-active:text-primary transition-colors">{OWNER_NAME}</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-blue-200">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-primary transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Home
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="hover:text-primary transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>About Us
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="hover:text-primary transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Our Services
                </a>
              </li>
              <li>
                <a 
                  href="#appointment" 
                  onClick={(e) => handleLinkClick(e, 'appointment')}
                  className="hover:text-primary transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Book Visit
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2 inline-block">Local Presence</h4>
            <ul className="space-y-4 text-blue-200 text-sm">
              <li className="flex items-center"><MapPinIcon className="w-4 h-4 mr-2 text-primary" /> Serving Erandol City & Rural</li>
              <li className="flex items-center"><MapPinIcon className="w-4 h-4 mr-2 text-primary" /> Jalgaon District Coverage</li>
              <li className="flex items-center"><ShieldCheckIcon className="w-4 h-4 mr-2 text-primary" /> CSC & Maha Online Registered</li>
              <li className="flex items-center"><GlobeIcon className="w-4 h-4 mr-2 text-primary" /> Digital India Partner</li>
            </ul>
            <div className="mt-8 p-4 bg-blue-900/50 rounded-xl border border-blue-800">
                <p className="text-[10px] text-blue-400 italic mb-2 font-bold uppercase tracking-widest">Service Keywords</p>
                <p className="text-[11px] text-blue-300 leading-tight">Aadhar Center Erandol, Online Application Jalgaon, Caste Certificate Specialist, Ration Card Update, MahaDBT Forms.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-300">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved.</p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <p>System Online • Trusted Provider</p>
          </div>
        </div>
      </div>
      
      {/* Invisible Secret Trigger for Admin */}
      <button 
        onClick={onAdminClick}
        className="absolute bottom-1 right-1 w-2 h-2 opacity-0 hover:opacity-10 cursor-default"
        aria-hidden="true"
      ></button>
    </footer>
  );
};

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const GlobeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
  </svg>
);

export default Footer;
