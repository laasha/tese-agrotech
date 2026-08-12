import React from 'react';

const VegetablesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14 21L8 15l-1-1 3-3 6 6-3 3-1 1z" />
        <path d="M5 12l-2-2 3-3 2 2" />
        <path d="m2 15 3 3" />
        <path d="m18 16 3 3" />
        <path d="m21 13-3 3" />
    </svg>
);

export default VegetablesIcon;