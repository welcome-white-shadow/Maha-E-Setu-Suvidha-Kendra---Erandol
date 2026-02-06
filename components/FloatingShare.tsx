
import React from 'react';
import { Share2 } from 'lucide-react';
import { BUSINESS_NAME } from '../constants';
import { shareContent } from '../utils/share';

const FloatingShare: React.FC = () => {
  const handleGlobalShare = () => {
    const url = window.location.origin;
    const text = `Need government services like Aadhar, PAN, or Certificates? Visit ${BUSINESS_NAME} in Erandol. Fast and trusted!`;
    shareContent(BUSINESS_NAME, text, url);
  };

  return (
    <button
      onClick={handleGlobalShare}
      className="fixed bottom-28 right-8 z-[100] bg-secondary text-white p-4 rounded-full shadow-2xl shadow-blue-200 hover:bg-blue-800 hover:scale-110 transition-all duration-300 group"
      aria-label="Share this website"
    >
      <Share2 className="w-6 h-6" />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 text-sm font-bold px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-gray-100">
        Share Website
      </span>
    </button>
  );
};

export default FloatingShare;
