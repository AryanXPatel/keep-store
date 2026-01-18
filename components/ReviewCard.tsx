import React from 'react';
import { ReviewStars } from './ReviewStars';
import { Review } from '../types';
import { CheckCircle } from 'lucide-react';

interface ReviewCardProps {
    review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="py-6 border-b border-gray-100 last:border-0">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{review.author}</span>
                        {review.verified && (
                            <span className="flex items-center gap-1 text-[10px] text-green-600 font-medium uppercase tracking-wider">
                                <CheckCircle className="w-3 h-3" />
                                Verified
                            </span>
                        )}
                    </div>
                    <ReviewStars rating={review.rating} size="sm" />
                </div>
                <span className="text-xs text-gray-400">{formatDate(review.date)}</span>
            </div>

            {/* Title */}
            {review.title && (
                <h4 className="font-bold text-sm mb-2">{review.title}</h4>
            )}

            {/* Content */}
            <p className="text-sm text-gray-600 leading-relaxed">{review.content}</p>
        </div>
    );
};
