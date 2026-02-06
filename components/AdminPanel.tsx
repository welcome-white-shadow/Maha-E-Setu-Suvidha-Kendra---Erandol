
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, FileText, Settings, LogOut, Trash2, CheckCircle, Clock, Search, Plus, Edit2, X, Image as ImageIcon, Briefcase } from 'lucide-react';
import { BUSINESS_NAME, OWNER_NAME, SERVICES as INITIAL_SERVICES } from '../constants';
import { ServiceItem, Language } from '../types';

interface AdminPanelProps {
  onLogout: () => void;
}

interface Inquiry {
  id: number;
  name: string;
  service: string;
  message: string;
  date: string;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [activeTab, setActiveTab] = useState<'dash' | 'inquiries' | 'services' | 'settings'>('dash');
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  // Form State for Adding/Editing Service
  const [formData, setFormData] = useState<Partial<ServiceItem>>({
    title: { en: '', mr: '', hi: '' },
    description: { en: '', mr: '', hi: '' },
    documents: { en: [], mr: [], hi: [] },
    icon: 'FileText',
    imageUrl: ''
  });

  useEffect(() => {
    // Load Inquiries
    const savedInquiries = localStorage.getItem('site_inquiries');
    if (savedInquiries) {
      setInquiries(JSON.parse(savedInquiries));
    }

    // Load Services from local storage or use initial ones
    const savedServices = localStorage.getItem('site_services');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      setServices(INITIAL_SERVICES);
      localStorage.setItem('site_services', JSON.stringify(INITIAL_SERVICES));
    }
  }, []);

  const deleteInquiry = (id: number) => {
    const updated = inquiries.filter(i => i.id !== id);
    setInquiries(updated);
    localStorage.setItem('site_inquiries', JSON.stringify(updated));
  };

  const clearAllInquiries = () => {
    if (window.confirm('Delete all inquiry history?')) {
      setInquiries([]);
      localStorage.removeItem('site_inquiries');
    }
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedServices: ServiceItem[];

    if (editingService) {
      updatedServices = services.map(s => s.id === editingService.id ? { ...s, ...formData } as ServiceItem : s);
    } else {
      const newService: ServiceItem = {
        ...formData,
        id: `service-${Date.now()}`,
      } as ServiceItem;
      updatedServices = [...services, newService];
    }

    setServices(updatedServices);
    localStorage.setItem('site_services', JSON.stringify(updatedServices));
    setIsServiceModalOpen(false);
    setEditingService(null);
    setFormData({
      title: { en: '', mr: '', hi: '' },
      description: { en: '', mr: '', hi: '' },
      documents: { en: [], mr: [], hi: [] },
      icon: 'FileText',
      imageUrl: ''
    });
  };

  const openEditService = (service: ServiceItem) => {
    setEditingService(service);
    setFormData(service);
    setIsServiceModalOpen(true);
  };

  const deleteService = (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      const updated = services.filter(s => s.id !== id);
      setServices(updated);
      localStorage.setItem('site_services', JSON.stringify(updated));
    }
  };

  return (
    <div className="fixed inset-0 z-[300] bg-gray-900 text-white flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-700 flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white text-xs">Admin</div>
          <span className="font-bold text-sm tracking-tight">Admin Console</span>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dash')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dash' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-700'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('inquiries')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'inquiries' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-700'}`}
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Inquiries</span>
            {inquiries.length > 0 && (
              <span className="ml-auto bg-white/20 px-2 py-0.5 rounded-full text-[10px]">{inquiries.length}</span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'services' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-700'}`}
          >
            <Briefcase className="w-5 h-5" />
            <span className="font-medium">Manage Services</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-700'}`}
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button 
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Exit Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto bg-gray-900 p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {OWNER_NAME}</h1>
            <p className="text-gray-400 text-sm">Portal Management System v1.1</p>
          </div>
          <button onClick={onLogout} className="md:hidden p-2 text-red-400">
             <LogOut className="w-6 h-6" />
          </button>
        </header>

        {activeTab === 'dash' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700">
                <div className="flex justify-between mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-400">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-gray-400 text-sm font-medium">Total Inquiries</h3>
                <p className="text-3xl font-bold mt-1">{inquiries.length}</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700">
                <div className="flex justify-between mb-4">
                  <div className="p-3 bg-orange-500/20 rounded-2xl text-orange-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-gray-400 text-sm font-medium">Active Services</h3>
                <p className="text-3xl font-bold mt-1">{services.length}</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700">
                <div className="flex justify-between mb-4">
                  <div className="p-3 bg-green-500/20 rounded-2xl text-green-400">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-gray-400 text-sm font-medium">System Status</h3>
                <p className="text-3xl font-bold mt-1 text-green-400">Online</p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-3xl border border-gray-700 p-6">
              <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {inquiries.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-primary">
                        {item.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.service}</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-600 font-mono uppercase">{item.date}</p>
                  </div>
                ))}
                {inquiries.length === 0 && <p className="text-center text-gray-500 py-8">No recent activity detected.</p>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Appointment History</h3>
              <button 
                onClick={clearAllInquiries}
                className="text-xs text-red-400 hover:underline flex items-center"
              >
                <Trash2 className="w-3 h-3 mr-1" /> Clear All
              </button>
            </div>

            <div className="bg-gray-800 rounded-3xl border border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-700/50 text-gray-400 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-bold">Client Name</th>
                      <th className="px-6 py-4 font-bold">Service</th>
                      <th className="px-6 py-4 font-bold">Message</th>
                      <th className="px-6 py-4 font-bold">Date</th>
                      <th className="px-6 py-4 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {inquiries.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-700/30 transition-colors">
                        <td className="px-6 py-4 font-semibold text-sm">{item.name}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded-md">
                            {item.service}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs text-gray-400 max-w-xs truncate">{item.message}</td>
                        <td className="px-6 py-4 text-[10px] text-gray-500 font-mono">{item.date}</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => deleteInquiry(item.id)}
                            className="p-2 text-gray-500 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Manage Services</h3>
              <button 
                onClick={() => {
                  setEditingService(null);
                  setFormData({
                    title: { en: '', mr: '', hi: '' },
                    description: { en: '', mr: '', hi: '' },
                    documents: { en: [], mr: [], hi: [] },
                    icon: 'FileText',
                    imageUrl: ''
                  });
                  setIsServiceModalOpen(true);
                }}
                className="bg-primary hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-gray-800 rounded-3xl border border-gray-700 overflow-hidden flex flex-col">
                  <div className="h-32 bg-gray-900 relative">
                    <img src={service.imageUrl} alt="" className="w-full h-full object-cover opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/10 backdrop-blur p-3 rounded-2xl">
                        <Briefcase className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-grow">
                    <h4 className="font-bold text-lg mb-2">{service.title.en}</h4>
                    <p className="text-gray-400 text-xs mb-4 line-clamp-2">{service.description.en}</p>
                    <div className="flex justify-end space-x-2 mt-auto">
                      <button 
                        onClick={() => openEditService(service)}
                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-blue-400 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteService(service.id)}
                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab (Placeholder as before) */}
        {activeTab === 'settings' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 max-w-2xl">
            <h3 className="text-xl font-bold mb-6">System Settings</h3>
            <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700 space-y-4">
              <p className="text-sm text-gray-400 italic">Security and system settings can be managed here.</p>
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Service Modal */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-[400] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-800 w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-y-auto border border-gray-700 p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">{editingService ? 'Edit Service' : 'Add New Service'}</h2>
              <button onClick={() => setIsServiceModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Image URL & Icon */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Visuals</label>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Image URL (Unsplash/Direct Link)</label>
                  <input 
                    type="url" 
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="https://images.unsplash.com/..." 
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Icon Name (Lucide Icon)</label>
                  <select 
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm"
                    value={formData.icon}
                    onChange={(e) => setFormData({...formData, icon: e.target.value})}
                  >
                    <option value="FileText">Document</option>
                    <option value="CreditCard">Card</option>
                    <option value="User">User</option>
                    <option value="ShieldCheck">Verified</option>
                    <option value="Landmark">Government</option>
                    <option value="Globe">Global</option>
                  </select>
                </div>
              </div>

              {/* Titles */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Titles</label>
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="Title (English)" 
                    value={formData.title?.en}
                    onChange={(e) => setFormData({...formData, title: {...formData.title!, en: e.target.value}})}
                    required
                  />
                  <input 
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="शीर्षक (मराठी)" 
                    value={formData.title?.mr}
                    onChange={(e) => setFormData({...formData, title: {...formData.title!, mr: e.target.value}})}
                    required
                  />
                  <input 
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="शीर्षक (हिंदी)" 
                    value={formData.title?.hi}
                    onChange={(e) => setFormData({...formData, title: {...formData.title!, hi: e.target.value}})}
                    required
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4 md:col-span-2">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Descriptions</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <textarea 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm h-24" 
                    placeholder="Description (English)"
                    value={formData.description?.en}
                    onChange={(e) => setFormData({...formData, description: {...formData.description!, en: e.target.value}})}
                    required
                  />
                  <textarea 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm h-24" 
                    placeholder="वर्णन (मराठी)"
                    value={formData.description?.mr}
                    onChange={(e) => setFormData({...formData, description: {...formData.description!, mr: e.target.value}})}
                    required
                  />
                  <textarea 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm h-24" 
                    placeholder="विवरण (हिंदी)"
                    value={formData.description?.hi}
                    onChange={(e) => setFormData({...formData, description: {...formData.description!, hi: e.target.value}})}
                    required
                  />
                </div>
              </div>

              {/* Documents Needed (Simplified as comma-separated list) */}
              <div className="space-y-4 md:col-span-2">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">Required Documents (Comma Separated)</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="Docs (English) e.g. Aadhar, PAN" 
                    value={formData.documents?.en.join(', ')}
                    onChange={(e) => setFormData({...formData, documents: {...formData.documents!, en: e.target.value.split(',').map(s => s.trim())}})}
                    required
                  />
                  <input 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="कागदपत्रे (मराठी)" 
                    value={formData.documents?.mr.join(', ')}
                    onChange={(e) => setFormData({...formData, documents: {...formData.documents!, mr: e.target.value.split(',').map(s => s.trim())}})}
                    required
                  />
                  <input 
                    className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm" 
                    placeholder="दस्तावेज़ (हिंदी)" 
                    value={formData.documents?.hi.join(', ')}
                    onChange={(e) => setFormData({...formData, documents: {...formData.documents!, hi: e.target.value.split(',').map(s => s.trim())}})}
                    required
                  />
                </div>
              </div>

              <div className="md:col-span-2 flex justify-end space-x-4">
                <button 
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-6 py-3 rounded-xl bg-gray-700 text-white font-bold hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-orange-600 transition-all shadow-lg"
                >
                  {editingService ? 'Save Changes' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
