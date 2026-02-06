
import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { TRANSLATIONS, CONTACT_NUMBER, WHATSAPP_LINK, OWNER_NAME } from '../constants';
import { Language } from '../types';

interface ContactProps {
  lang: Language;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {t.contact_info}
          </h2>
          <p className="text-gray-600">Reach out to us for any queries or document requirements.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <a 
                href={`tel:${CONTACT_NUMBER.replace(/\s/g, '')}`}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-primary transition-all group"
              >
                <Phone className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-800 mb-1">Call Us</h3>
                <p className="text-gray-600 font-medium">{CONTACT_NUMBER}</p>
              </a>
              
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-green-500 transition-all group"
              >
                <MessageCircle className="w-10 h-10 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-800 mb-1">WhatsApp Chat</h3>
                <p className="text-gray-600 font-medium">Available 24/7</p>
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Visit Our Office</h3>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Maha E Setu Suvidha Kendra</strong><br />
                    Proprietor: {OWNER_NAME}<br />
                    Marwadi Lane, Erandol,<br />
                    Jalgaon District, Maharashtra - 425109
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="rounded-3xl overflow-hidden shadow-xl h-[400px] border-4 border-white bg-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.9126!2d75.3229!3d20.9221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd93e0f201f0743%3A0x91efcf10c2f61462!2sMarwadi+Ln%2C+Erandol%2C+Maharashtra+425109!5e0!3m2!1sen!2sin!4v1738596000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
