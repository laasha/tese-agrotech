import React from 'react';

const FieldCropsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2v20" />
        <path d="m16 6-4 4-4-4" />
        <path d="m16 12-4 4-4-4" />
        <path d="m16 18-4 4-4-4" />
    </svg>
);

export default FieldCropsIcon;