
import React, { useState, useEffect } from 'react';
import { Share2, Info, ChevronRight, X, CheckCircle2 } from 'lucide-react';
import { SERVICES as INITIAL_SERVICES, SERVICE_ICONS, TRANSLATIONS, BUSINESS_NAME } from '../constants';
import { Language, ServiceItem } from '../types';
import { shareContent } from '../utils/share';

interface ServicesProps {
  lang: Language;
}

const Services: React.FC<ServicesProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    // Load services from local storage (synced with Admin Panel)
    const loadServices = () => {
      const saved = localStorage.getItem('site_services');
      if (saved) {
        setServices(JSON.parse(saved));
      } else {
        setServices(INITIAL_SERVICES);
      }
    };

    loadServices();
    
    // Simple way to refresh if local storage changes (e.g. in another tab or after modal close in parent)
    const interval = setInterval(loadServices, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleShareService = (e: React.MouseEvent, serviceTitle: string) => {
    e.stopPropagation();
    const url = window.location.origin;
    const shareText = `Check out ${serviceTitle} at ${BUSINESS_NAME}, Erandol! Professional government services under one roof.`;
    shareContent(BUSINESS_NAME, shareText, url);
  };

  const openDetails = (service: ServiceItem) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeDetails = () => {
    setSelectedService(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            {t.services_title}
          </h2>
          <p className="text-gray-600">
            We provide a comprehensive range of digital and government documentation services. Click on any service to see the <span className="text-primary font-bold">required documents</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-orange-100 group overflow-hidden flex flex-col cursor-pointer"
              onClick={() => openDetails(service)}
            >
              {/* Service Image */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.imageUrl} 
                  alt={service.title[lang]} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Overlay Icon */}
                <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    {SERVICE_ICONS[service.icon] || SERVICE_ICONS['FileText']}
                  </div>
                  <h3 className="text-white font-bold drop-shadow-md">
                    {service.title[lang]}
                  </h3>
                </div>

                <button 
                  onClick={(e) => handleShareService(e, service.title[lang])}
                  className="absolute top-4 right-4 p-2 text-white bg-black/20 backdrop-blur-md hover:bg-primary transition-colors rounded-full"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
                  {service.description[lang]}
                </p>
                
                <button className="mt-auto flex items-center justify-between text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                  <span>View Documents Needed</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div 
              className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-48 md:h-64">
                <img 
                  src={selectedService.imageUrl} 
                  alt={selectedService.title[lang]} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <button 
                  onClick={closeDetails}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-8 text-white">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 bg-white rounded-lg">
                      {SERVICE_ICONS[selectedService.icon] || SERVICE_ICONS['FileText']}
                    </div>
                    <span className="text-sm font-bold tracking-widest uppercase text-primary">Required Documents</span>
                  </div>
                  <h3 className="text-3xl font-extrabold">{selectedService.title[lang]}</h3>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <p className="text-gray-600 mb-8 italic border-l-4 border-orange-100 pl-4">
                  {selectedService.description[lang]}
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  {selectedService.documents[lang].map((doc, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium">{doc}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <a 
                    href={`https://wa.me/918530602291?text=${encodeURIComponent(`Hello, I want to inquire about ${selectedService.title[lang]} service.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-green-100"
                  >
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <button 
                    onClick={closeDetails}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-16 text-center">
            <div className="inline-block p-1 rounded-2xl bg-white shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm px-8 py-3">
                    Don't see what you need? <span className="text-primary font-bold">We handle ALL government portals!</span> Visit us for any online work.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
