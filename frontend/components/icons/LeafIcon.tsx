import React from 'react';

const LeafIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20 6c-2.2.5-4.5 1.5-7 1.5-4.5 0-7-3-7-3s3 2.5 7 2.5c2.5 0 4.8-.9 7-1.5z" />
        <path d="M4 12c2.2.5 4.5 1.5 7 1.5 4.5 0 7-3 7-3s-3 2.5-7 2.5c-2.5 0-4.8-.9-7-1.5z" />
        <path d="M4 18c2.2.5 4.5 1.5 7 1.5 4.5 0 7-3 7-3s-3 2.5-7 2.5c-2.5 0-4.8-.9-7-1.5z" />
    </svg>
);

export default LeafIcon;