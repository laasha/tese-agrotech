import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl ${className}`}
            {...props}
        >
            {/* Top border shine effect */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />

            {children}
        </div>
    );
};

export default GlassCard;
