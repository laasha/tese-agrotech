import React from 'react';

const AgroAiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        {...props}
    >
        <defs>
            <linearGradient id="agroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" /> {/* green-400 */}
                <stop offset="100%" stopColor="#16a34a" /> {/* green-600 */}
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <path 
            fill="url(#agroGradient)" 
            d="M32 2 C18 10, 10 24, 10 32 C10 50, 32 62, 32 62 C32 62, 54 50, 54 32 C54 24, 46 10, 32 2z"
        />
        <g fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
            {/* Central stem */}
            <path d="M32 58 V 26" />
            
            {/* Left branches */}
            <path d="M32 46 L 22 40" />
            <path d="M32 36 L 18 28" />

            {/* Right branches */}
            <path d="M32 40 L 42 46" />
            <path d="M32 30 L 46 36" />
        </g>
        <circle cx="32" cy="24" r="2.5" fill="white" filter="url(#glow)" />
    </svg>
);

export default AgroAiIcon;