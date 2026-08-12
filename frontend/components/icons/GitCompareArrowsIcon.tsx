import React from 'react';

const GitCompareArrowsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="19" r="3" />
        <path d="M14.5 7.5 9.5 12.5" />
        <path d="M9.5 11.5 14.5 16.5" />
    </svg>
);

export default GitCompareArrowsIcon;
