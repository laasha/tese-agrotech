import React from 'react';

const ClockRewindIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 8 14" />
        <path d="M15.9 15.9A5 5 0 1 0 12 7" />
    </svg>
);

export default ClockRewindIcon;