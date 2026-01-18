import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { Eye, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  index?: number;
  isInWishlist?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  onQuickView,
  index = 0,
  isInWishlist = false,
  onToggleWishlist
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add staggered delay based on index
          setTimeout(() => {
            setIsVisible(true);
          }, (index % 4) * 100);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) onToggleWishlist(product);
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onClick && onClick(product)}
      className={`product-card relative aspect-square border-r border-b border-black group overflow-hidden bg-white cursor-none transition-all duration-700 ease-out ${isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-8'
        }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Wishlist Heart Button */}
      {onToggleWishlist && (
        <button
          onClick={handleWishlistClick}
          className={`absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm border transition-all duration-300 hover:scale-110 ${isInWishlist
              ? 'border-red-200 bg-red-50'
              : 'border-gray-200 opacity-0 group-hover:opacity-100'
            }`}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            strokeWidth={1.5}
          />
        </button>
      )}

      {/* Stock Badge */}
      {product.stock === 'low_stock' && (
        <div className="absolute top-4 left-4 z-20 px-2 py-1 bg-orange-500 text-white text-[9px] font-bold uppercase tracking-wider">
          Low Stock
        </div>
      )}
      {product.stock === 'out_of_stock' && (
        <div className="absolute top-4 left-4 z-20 px-2 py-1 bg-red-500 text-white text-[9px] font-bold uppercase tracking-wider">
          Sold Out
        </div>
      )}

      {/* Product Image Container */}
      <div className="w-full h-full p-8 md:p-12 flex items-center justify-center relative">
        {/* Image with enhanced transitions */}
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image w-full h-full object-contain object-center"
          draggable={false}
        />

        {/* Gradient Overlay on Hover */}
        <div className="product-card-overlay"></div>

        {/* Quick View Indicator */}
        <button
          onClick={handleQuickViewClick}
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-sm border border-black text-gray-800 transition-all duration-300 hover:bg-black hover:text-white ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
        >
          <Eye className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Quick View</span>
        </button>
      </div>

      {/* Corner Index Badge */}
      <div className={`absolute top-4 left-4 transition-opacity duration-300 ${product.stock ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}>
        <span className="text-[10px] text-gray-400 font-medium">
          {String(product.id).padStart(2, '0')}
        </span>
      </div>

      {/* Price Tag - Bottom Right */}
      <div className={`absolute bottom-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
        <span className="text-sm font-bold">${product.price}</span>
      </div>

      {/* Floating Label (Custom Cursor Follower) - Enhanced */}
      {isHovered && (
        <div
          className="floating-label absolute pointer-events-none z-10 px-4 py-2 whitespace-nowrap"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: 'translate(12px, 12px)',
          }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-black block">
            {product.name}
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      )}

      {/* Border Highlight on Hover */}
      <div className={`absolute inset-0 border-2 border-black pointer-events-none transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
    </div>
  );
};