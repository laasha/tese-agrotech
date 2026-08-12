import React from 'react';

const ThunderstormIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="M21.74 18.9A5 5 0 0 0 17 14h-2a8 8 0 1 0-7.4 10.4" />
        <path d="m15 14-3 5h4l-3 5" />
    </svg>
);

export default ThunderstormIcon;