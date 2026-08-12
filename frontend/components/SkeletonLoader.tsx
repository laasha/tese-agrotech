import React from 'react';

interface SkeletonLoaderProps {
    className?: string;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ className = 'h-4 w-full' }) => {
    return (
        <div className={`bg-gray-200 dark:bg-gray-700 rounded animate-shimmer ${className}`} />
    );
};

export default SkeletonLoader;
