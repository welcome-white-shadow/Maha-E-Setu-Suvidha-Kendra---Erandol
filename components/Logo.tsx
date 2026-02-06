import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "", size }) => {
  const dimension = size ? `${size}px` : undefined;
  
  return (
    <div 
      className={`flex items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white shadow-sm flex-shrink-0 ${className}`}
      style={dimension ? { width: dimension, height: dimension, minWidth: dimension, minHeight: dimension } : {}}
    >
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDQlKKV2-6MCTaXTcsauLqn54KjH42I1RnJg&s" 
        alt="Maha E Setu Logo" 
        className="w-full h-full object-contain p-0.5"
      />
    </div>
  );
};

export default Logo;