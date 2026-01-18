import React, { useState } from 'react';
import { ReviewStars } from './ReviewStars';
import { ReviewCard } from './ReviewCard';
import { Review } from '../types';
import { MessageSquare, PenLine } from 'lucide-react';

interface ReviewsSectionProps {
    reviews: Review[];
    productName: string;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, productName }) => {
    const [showWriteReview, setShowWriteReview] = useState(false);
    const [visibleCount, setVisibleCount] = useState(3);

    // Calculate average rating
    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    // Rating distribution
    const distribution = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews.filter(r => Math.floor(r.rating) === star).length,
        percentage: reviews.length > 0
            ? (reviews.filter(r => Math.floor(r.rating) === star).length / reviews.length) * 100
            : 0
    }));

    if (reviews.length === 0) {
        return (
            <div className="py-16 px-8 text-center border-t border-black">
                <MessageSquare className="w-12 h-12 text-gray-200 mx-auto mb-4" strokeWidth={1} />
                <h3 className="text-xl font-medium mb-2">No Reviews Yet</h3>
                <p className="text-sm text-gray-500 mb-6">Be the first to review this product</p>
                <button
                    onClick={() => setShowWriteReview(true)}
                    className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors"
                >
                    Write a Review
                </button>
            </div>
        );
    }

    return (
        <div className="border-t border-black">
            {/* Section Header */}
            <div className="py-8 px-6 border-b border-black flex items-center justify-center bg-gray-50">
                <h3 className="text-xl font-medium tracking-tight">Customer Reviews</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                {/* Rating Summary */}
                <div className="p-8 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold mb-2">{averageRating.toFixed(1)}</div>
                    <ReviewStars rating={averageRating} size="lg" />
                    <p className="text-sm text-gray-500 mt-2">Based on {reviews.length} reviews</p>

                    {/* Rating Bars */}
                    <div className="w-full max-w-[200px] mt-6 space-y-2">
                        {distribution.map(({ star, count, percentage }) => (
                            <div key={star} className="flex items-center gap-2 text-xs">
                                <span className="w-3 text-gray-500">{star}</span>
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <span className="w-6 text-gray-400 text-right">{count}</span>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => setShowWriteReview(true)}
                        className="mt-8 px-6 py-3 border border-black text-xs font-bold uppercase tracking-[0.15em] flex items-center gap-2 hover:bg-black hover:text-white transition-colors"
                    >
                        <PenLine className="w-4 h-4" strokeWidth={1.5} />
                        Write a Review
                    </button>
                </div>

                {/* Reviews List */}
                <div className="lg:col-span-2 p-8">
                    <div className="divide-y divide-gray-100">
                        {reviews.slice(0, visibleCount).map(review => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>

                    {visibleCount < reviews.length && (
                        <button
                            onClick={() => setVisibleCount(prev => prev + 5)}
                            className="mt-6 w-full py-3 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500 hover:border-black hover:text-black transition-colors"
                        >
                            Load More Reviews ({reviews.length - visibleCount} remaining)
                        </button>
                    )}
                </div>
            </div>

            {/* Write Review Modal */}
            {showWriteReview && (
                <WriteReviewModal
                    productName={productName}
                    onClose={() => setShowWriteReview(false)}
                    onSubmit={(review) => {
                        console.log('Review submitted:', review);
                        setShowWriteReview(false);
                    }}
                />
            )}
        </div>
    );
};

// Write Review Modal Component
interface WriteReviewModalProps {
    productName: string;
    onClose: () => void;
    onSubmit: (review: { rating: number; title: string; content: string }) => void;
}

const WriteReviewModal: React.FC<WriteReviewModalProps> = ({ productName, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) return;
        onSubmit({ rating, title, content });
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white max-w-lg w-full max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-medium">Write a Review</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-black">✕</button>
                    </div>

                    <p className="text-sm text-gray-500 mb-6">Reviewing: <strong>{productName}</strong></p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Star Rating Input */}
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                                Your Rating *
                            </label>
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        className="p-1 transition-transform hover:scale-110"
                                    >
                                        <svg
                                            className={`w-8 h-8 ${star <= (hoverRating || rating)
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'fill-gray-100 text-gray-200'
                                                }`}
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Title */}
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Review Title
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Sum it up in a few words"
                                className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                            />
                        </div>

                        {/* Content */}
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Your Review *
                            </label>
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What did you like or dislike about this product?"
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors resize-none"
                                required
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={rating === 0 || !content}
                            className="w-full h-12 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Submit Review
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
