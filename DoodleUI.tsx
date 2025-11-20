import React from 'react';
import { motion } from 'framer-motion';

interface DoodleBoxProps {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  bgColor?: string;
  borderColor?: string;
}

export const DoodleBox: React.FC<DoodleBoxProps> = ({ 
  children, 
  className = "", 
  rotate = 0, 
  bgColor = "bg-white",
  borderColor = "border-ink"
}) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, rotate: rotate * -1 }}
      className={`relative ${className}`}
    >
      <div 
        className={`absolute inset-0 translate-x-1 translate-y-1 border-2 ${borderColor} bg-black rounded-lg`} 
        style={{ transform: `rotate(${rotate}deg) translate(4px, 4px)` }}
      />
      <div 
        className={`relative border-2 ${borderColor} ${bgColor} p-4 rounded-lg shadow-sm z-10`}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {children}
      </div>
    </motion.div>
  );
};

export const Tape: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`absolute w-24 h-8 bg-cream/80 border-l-2 border-r-2 border-white/50 rotate-[-15deg] shadow-sm opacity-70 z-20 ${className}`} 
       style={{ backdropFilter: 'blur(2px)' }} />
);

export const HandDrawnArrow: React.FC<{ direction?: 'down' | 'right' | 'left', className?: string }> = ({ direction = 'down', className = "" }) => {
  const rotation = direction === 'right' ? -90 : direction === 'left' ? 90 : 0;
  
  return (
    <svg className={`w-12 h-12 text-ink ${className}`} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rotation}deg)` }}>
      <path d="M50 10 L50 80 M20 50 L50 90 L80 50" />
    </svg>
  );
};

export const Sticker: React.FC<{ text: string; color: string; rotate?: string }> = ({ text, color, rotate = "rotate-3" }) => (
  <div className={`inline-block px-4 py-1 rounded-full border-2 border-ink font-doodle font-bold text-lg shadow-hard-sm ${color} ${rotate}`}>
    {text}
  </div>
);
