import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      className={`
        relative overflow-hidden
        bg-white/5 
        backdrop-blur-xl 
        border border-white/10
        shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]
        rounded-2xl
        ${className}
      `}
      onClick={onClick}
    >
      {/* Subtle Shine Effect at the top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent opacity-50" />

      {children}
    </div>
  );
};

export default GlassCard;