
import React from 'react';
import { AppleData } from '../types';

interface AppleProps {
  apple: AppleData;
  onClick: (id: number) => void;
}

const Apple: React.FC<AppleProps> = ({ apple, onClick }) => {
  const isMatched = apple.status === 'matched';
  const isSelected = apple.status === 'selected';
  const isError = apple.status === 'error';

  if (isMatched) {
    return <div className="w-12 h-12 md:w-16 md:h-16 transition-opacity duration-500 opacity-0 pointer-events-none" />;
  }

  return (
    <button
      onClick={() => apple.status === 'active' && onClick(apple.id)}
      disabled={apple.status !== 'active' && apple.status !== 'selected'}
      className={`
        relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full transition-all duration-200
        transform hover:scale-105 active:scale-95
        ${isSelected ? 'ring-4 ring-yellow-400 scale-110 z-10' : ''}
        ${isError ? 'bg-red-200 ring-4 ring-red-500' : 'bg-transparent'}
      `}
    >
      {/* Apple SVG Shape */}
      <svg 
        viewBox="0 0 100 100" 
        className={`w-full h-full drop-shadow-md transition-colors duration-200 ${isError ? 'fill-red-400' : 'fill-red-500 hover:fill-red-600'}`}
      >
        <path d="M50 20 C60 15 85 15 85 45 C85 75 60 90 50 90 C40 90 15 75 15 45 C15 15 40 15 50 20 Z" />
        <path d="M50 20 Q55 5 65 10" stroke="#4a2c1d" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M52 15 Q60 5 70 12" fill="#4ade80" />
      </svg>
      
      {/* Number Overlay */}
      <span className="absolute font-jua text-white text-xl md:text-2xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] select-none">
        {apple.value}
      </span>
    </button>
  );
};

export default Apple;
