import React, { useEffect, useCallback } from 'react';
import { X, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface QuickViewProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
    onAddToCart: (product: Product) => void;
    onViewDetails: (product: Product) => void;
    isInWishlist?: boolean;
    onToggleWishlist?: (product: Product) => void;
}

export const QuickView: React.FC<QuickViewProps> = ({
    isOpen,
    onClose,
    product,
    onAddToCart,
    onViewDetails,
    isInWishlist = false,
    onToggleWishlist
}) => {
    const [selectedSize, setSelectedSize] = React.useState<string>('M');
    const [isAnimating, setIsAnimating] = React.useState(false);

    // Handle escape key
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
            // Trigger animation
            requestAnimationFrame(() => setIsAnimating(true));
        } else {
            setIsAnimating(false);
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen || !product) return null;

    const sizes = product.sizes || ['S', 'M', 'L', 'XL'];

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 transition-all duration-500 ${isAnimating ? 'opacity-100' : 'opacity-0'
                }`}
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className={`relative bg-white w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row transition-all duration-500 ${isAnimating ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
                    }`}
                onClick={e => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white border border-black hover:bg-black hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {/* Wishlist Button */}
                {onToggleWishlist && (
                    <button
                        onClick={() => onToggleWishlist(product)}
                        className="absolute top-4 right-16 z-10 w-10 h-10 flex items-center justify-center bg-white border border-black hover:bg-black hover:text-white transition-colors group"
                    >
                        <Heart
                            className={`w-5 h-5 transition-colors ${isInWishlist ? 'fill-red-500 text-red-500' : 'group-hover:text-white'}`}
                            strokeWidth={1.5}
                        />
                    </button>
                )}

                {/* Image Section */}
                <div className="w-full md:w-1/2 bg-gray-50 aspect-square md:aspect-auto flex items-center justify-center p-8 md:p-16">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain max-h-[400px] md:max-h-full"
                    />
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto">
                    {/* Category */}
                    <span className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-2">
                        {product.category || 'Collection'}
                    </span>

                    {/* Name */}
                    <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">
                        {product.name}
                    </h2>

                    {/* Price */}
                    <p className="text-2xl font-medium mb-6">
                        ${product.price.toFixed(2)}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-8 line-clamp-3">
                        {product.description}
                    </p>

                    {/* Size Selector */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">Select Size</h3>
                            <button className="text-[10px] font-bold uppercase tracking-wider underline hover:no-underline">
                                Size Guide
                            </button>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 border flex items-center justify-center text-sm font-bold transition-all ${selectedSize === size
                                            ? 'bg-black text-white border-black'
                                            : 'border-gray-300 hover:border-black'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Stock Badge */}
                    {product.stock && (
                        <div className="mb-6">
                            {product.stock === 'low_stock' && (
                                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                                    ⚡ Only a few left
                                </span>
                            )}
                            {product.stock === 'out_of_stock' && (
                                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                                    Out of Stock
                                </span>
                            )}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="mt-auto space-y-3">
                        <button
                            onClick={() => {
                                onAddToCart(product);
                                onClose();
                            }}
                            disabled={product.stock === 'out_of_stock'}
                            className="w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                            Add to Bag — ${product.price.toFixed(2)}
                        </button>

                        <button
                            onClick={() => {
                                onViewDetails(product);
                                onClose();
                            }}
                            className="w-full h-12 border border-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                            View Full Details
                            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
