
import React, { useState } from 'react';
import { Lock, X, ShieldAlert } from 'lucide-react';

interface AdminLoginProps {
  onLogin: (pass: string) => void;
  onClose: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onClose }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1234') { // Default demo passcode
      onLogin(passcode);
    } else {
      setError(true);
      setPasscode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-secondary/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl p-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Admin Access</h2>
          <p className="text-gray-500 text-sm">Please enter your secure access code</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="password"
              placeholder="Enter Passcode"
              className={`w-full px-4 py-4 text-center text-2xl tracking-[1em] rounded-xl bg-gray-50 border-2 outline-none transition-all ${
                error ? 'border-red-500 animate-shake' : 'border-gray-100 focus:border-secondary'
              }`}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              autoFocus
            />
            {error && (
              <div className="absolute -bottom-6 left-0 right-0 text-center">
                <p className="text-red-500 text-xs font-bold flex items-center justify-center">
                  <ShieldAlert className="w-3 h-3 mr-1" /> Invalid Access Code
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-secondary hover:bg-blue-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
          >
            Authorize Access
          </button>
        </form>
        
        <p className="text-center text-[10px] text-gray-400 mt-8 uppercase tracking-widest font-bold">
          Authorized Personnel Only
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
