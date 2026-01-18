import React from 'react';

interface SkeletonProps {
    className?: string;
    width?: string;
    height?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    className = '',
    width,
    height
}) => {
    return (
        <div
            className={`bg-gray-200 animate-pulse rounded ${className}`}
            style={{ width, height }}
        />
    );
};

export const ProductCardSkeleton: React.FC = () => {
    return (
        <div className="aspect-square border-r border-b border-gray-200 p-8 bg-white">
            <Skeleton className="w-full h-3/4 mb-4" />
            <Skeleton className="w-2/3 h-4 mb-2" />
            <Skeleton className="w-1/3 h-4" />
        </div>
    );
};

export const GridSkeleton: React.FC<{ count?: number }> = ({ count = 8 }) => {
    return (
        <div className="w-full border-t border-l border-gray-200">
            <div className="grid grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: count }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};
