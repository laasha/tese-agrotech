import React from 'react';

const ViewfinderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="M21 6v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6Z" />
        <path d="M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z" />
    </svg>
);

export default ViewfinderIcon;
