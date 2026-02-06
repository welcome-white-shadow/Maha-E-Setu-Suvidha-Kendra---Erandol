
import React from 'react';
import { User, MapPin, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS, OWNER_NAME } from '../constants';
import { Language } from '../types';

interface AboutProps {
  lang: Language;
}

const About: React.FC<AboutProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4 underline decoration-primary decoration-4 underline-offset-8">
              {t.about_title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-orange-50 p-6 rounded-2xl border-l-4 border-primary">
                <h3 className="text-xl font-bold text-gray-800 flex items-center mb-3">
                  <User className="w-6 h-6 mr-2 text-primary" />
                  {t.about_owner}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t.about_desc}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700">Providing 100% digital and government verified documentation.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700">Quick processing and transparent fee structure.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-700">Dedicated support for rural and elderly citizens.</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <MapPin className="w-32 h-32 text-secondary" />
              </div>
              <h4 className="text-lg font-bold text-secondary mb-4">Location Focus</h4>
              <ul className="space-y-3 relative z-10">
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  <strong>Erandol City</strong> (Primary Location)
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  <strong>Jalgaon District</strong> (Regional Coverage)
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Nearby villages: Pimpalkhota, Kasoda, Vikhran
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Available for remote inquiries via WhatsApp
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
