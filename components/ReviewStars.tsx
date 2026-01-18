import React from 'react';
import { Star } from 'lucide-react';

interface ReviewStarsProps {
    rating: number;
    size?: 'sm' | 'md' | 'lg';
    showRating?: boolean;
}

export const ReviewStars: React.FC<ReviewStarsProps> = ({
    rating,
    size = 'md',
    showRating = false
}) => {
    const sizeClasses = {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5'
    };

    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            // Full star
            stars.push(
                <Star
                    key={i}
                    className={`${sizeClasses[size]} fill-yellow-400 text-yellow-400`}
                    strokeWidth={0}
                />
            );
        } else if (i - rating < 1 && i - rating > 0) {
            // Half star
            stars.push(
                <div key={i} className="relative">
                    <Star
                        className={`${sizeClasses[size]} text-gray-200`}
                        strokeWidth={1}
                    />
                    <div className="absolute inset-0 overflow-hidden" style={{ width: `${(rating - Math.floor(rating)) * 100}%` }}>
                        <Star
                            className={`${sizeClasses[size]} fill-yellow-400 text-yellow-400`}
                            strokeWidth={0}
                        />
                    </div>
                </div>
            );
        } else {
            // Empty star
            stars.push(
                <Star
                    key={i}
                    className={`${sizeClasses[size]} text-gray-200`}
                    strokeWidth={1}
                />
            );
        }
    }

    return (
        <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5">{stars}</div>
            {showRating && (
                <span className="text-sm font-medium text-gray-600 ml-1">
                    {rating.toFixed(1)}
                </span>
            )}
        </div>
    );
};
