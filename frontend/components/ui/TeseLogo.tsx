import React from 'react';

interface TeseLogoProps {
    className?: string;
}

const TeseLogo: React.FC<TeseLogoProps> = ({ className = '' }) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            width="40"
            height="40"
            style={{ width: '40px', height: '40px', maxWidth: '40px', maxHeight: '40px', display: 'block', flexShrink: 0 }}
        >
            <defs>
                <linearGradient id="leafGradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            {/* Cyber Leaf Shape */}
            <path
                d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12"
                stroke="url(#leafGradient)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="2 2"
                opacity="0.5"
            />

            <path
                d="M12 21C12 21 17 16 17 11C17 8.24 14.76 6 12 6C9.24 6 7 8.24 7 11C7 16 12 21 12 21Z"
                fill="url(#leafGradient)"
                filter="url(#glow)"
            />

            {/* Circuit Nodes */}
            <circle cx="12" cy="11" r="2" fill="#ecfdf5" />
            <circle cx="12" cy="6" r="1" fill="#34d399" />
            <circle cx="17" cy="11" r="1" fill="#34d399" />
            <circle cx="7" cy="11" r="1" fill="#34d399" />

            {/* Veins/Circuit Lines */}
            <path d="M12 11L12 16" stroke="#064e3b" strokeWidth="1" strokeLinecap="round" />
            <path d="M12 11L9 9" stroke="#064e3b" strokeWidth="1" strokeLinecap="round" />
            <path d="M12 11L15 9" stroke="#064e3b" strokeWidth="1" strokeLinecap="round" />
        </svg>
    );
};

export default TeseLogo;
