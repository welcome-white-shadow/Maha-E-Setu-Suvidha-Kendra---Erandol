
import React, { useState } from 'react';
import { Send, Clock, CheckCircle, MessageCircle } from 'lucide-react';
import { TRANSLATIONS, CONTACT_NUMBER } from '../constants';
import { Language } from '../types';

interface AppointmentProps {
  lang: Language;
}

const Appointment: React.FC<AppointmentProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState({
    name: '',
    service: 'Aadhar Services',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to LocalStorage for Admin Panel
    const newInquiry = {
      id: Date.now(),
      name: formData.name,
      service: formData.service,
      message: formData.message || 'No additional message',
      date: new Date().toLocaleString()
    };
    
    const existing = localStorage.getItem('site_inquiries');
    const inquiries = existing ? JSON.parse(existing) : [];
    localStorage.setItem('site_inquiries', JSON.stringify([newInquiry, ...inquiries]));

    const whatsappMsg = `Hello Nilesh, my name is ${formData.name}. I need help with ${formData.service}. ${formData.message}`;
    window.open(`https://wa.me/918530602291?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
    
    setIsSent(true);
    setFormData({ name: '', service: 'Aadhar Services', message: '' });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-secondary rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          <div className="md:w-1/2 p-10 lg:p-16 text-white bg-gradient-to-br from-secondary to-blue-900">
            <h2 className="text-3xl font-bold mb-6">{t.cta_book}</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Save time! Book an appointment before visiting so we can keep your documents ready and serve you faster.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Working Hours</p>
                  <p className="font-semibold">Mon - Sat: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Quick Response</p>
                  <p className="font-semibold">Usually within 30 minutes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 p-10 lg:p-16 bg-white">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter full name"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Required</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option>Aadhar Services</option>
                  <option>PAN Card</option>
                  <option>Voter ID</option>
                  <option>Income Certificate</option>
                  <option>Caste Certificate</option>
                  <option>Domicile & Age</option>
                  <option>Ration Card</option>
                  <option>MahaDBT</option>
                  <option>Land Records</option>
                  <option>Pension Schemes</option>
                  <option>Driving License</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Message</label>
                <textarea 
                  rows={3}
                  placeholder="Optional details..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                {isSent ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Booking Sent!</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    <span>Send to WhatsApp</span>
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 italic">
                You will be redirected to WhatsApp to confirm your booking.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
