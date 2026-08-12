import React from 'react';

const TeseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
    const { style, ...rest } = props;
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="32"
            height="32"
            style={{ width: '32px', height: '32px', maxWidth: '32px', maxHeight: '32px', display: 'block', flexShrink: 0, ...style }}
            {...rest}
        >
            <defs>
                <linearGradient id="teseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#65c372" /> 
                    <stop offset="100%" stopColor="#3BAE4A" />
                </linearGradient>
            </defs>
            <path 
                fill="url(#teseGradient)" 
                d="M32 2 C18 10, 10 24, 10 32 C10 50, 32 62, 32 62 C32 62, 54 50, 54 32 C54 24, 46 10, 32 2z"
            />
            <g fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
                {/* Main stem */}
                <path d="M32 58 V 24" />
                
                {/* Data veins */}
                <path d="M32 48 h -12" />
                <path d="M20 48 v -6" />
                
                <path d="M32 40 h 10" />
                <path d="M42 40 v 5" />

                <path d="M32 32 h -8" />
                <path d="M24 32 v -4" />

                <path d="M32 24 h 5" />
            </g>
        </svg>
    );
};

export default TeseIcon;
