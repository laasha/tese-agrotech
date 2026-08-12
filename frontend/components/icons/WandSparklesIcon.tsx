import React from 'react';

const WandSparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="m5 3 3 3m-3-3-3 3m3-3v3m11 2 3-3m-3 3-3-3m3 3v-3M9 9l-3 3m3-3 3 3m-3-3H6m12 0 3 3m-3-3-3 3m3-3h-3m-3 6 3 3m-3-3-3 3m3-3v3m-3-3H6m6 6 3 3m-3-3-3 3m3-3v3m6 0 3-3m-3 3-3-3m3 3h-3" />
    </svg>
);

export default WandSparklesIcon;
