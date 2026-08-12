import React from 'react';

const SproutIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M7 20h10" />
        <path d="M10 20v-6l-2.5-2.5" />
        <path d="M14 20v-6l2.5-2.5" />
        <path d="M6.5 8.5c1.5-1.5 4.5-1.5 6 0" />
        <path d="M17.5 8.5c-1.5-1.5-4.5-1.5-6 0" />
    </svg>
);

export default SproutIcon;