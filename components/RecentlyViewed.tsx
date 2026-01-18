import React, { useRef } from 'react';
import { Product } from '../types';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface RecentlyViewedProps {
    products: Product[];
    onProductClick: (product: Product) => void;
    currentProductId?: number;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({
    products,
    onProductClick,
    currentProductId
}) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Filter out current product
    const filteredProducts = products.filter(p => p.id !== currentProductId);

    if (filteredProducts.length === 0) return null;

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 200;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="border-t border-black">
            {/* Header */}
            <div className="py-6 px-6 border-b border-gray-200 flex items-center justify-between bg-gray-50">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Recently Viewed</h3>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => scroll('left')}
                        className="w-8 h-8 border border-gray-200 flex items-center justify-center hover:border-black transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-8 h-8 border border-gray-200 flex items-center justify-center hover:border-black transition-colors"
                    >
                        <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                </div>
            </div>

            {/* Horizontal Scroll */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto no-scrollbar py-6 px-6 gap-4"
            >
                {filteredProducts.map(product => (
                    <button
                        key={product.id}
                        onClick={() => onProductClick(product)}
                        className="flex-shrink-0 w-36 group"
                    >
                        <div className="aspect-square bg-gray-50 border border-gray-100 mb-3 overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <h4 className="text-xs font-medium truncate group-hover:underline">{product.name}</h4>
                        <p className="text-xs text-gray-500 mt-1">${product.price}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};
