import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { Eye, Heart, Flame, Sparkles } from 'lucide-react';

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

  // Determine primary badge to show (priority: Sale > New > Best Seller)
  const getPrimaryBadge = () => {
    if (product.isSale && product.originalPrice) {
      const discount = Math.round((1 - product.price / product.originalPrice) * 100);
      return { text: `${discount}% Off`, color: 'bg-red-500', icon: null };
    }
    if (product.isNew) {
      return { text: 'New', color: 'bg-[#E85A1C]', icon: Sparkles };
    }
    if (product.isBestSeller) {
      return { text: 'Best Seller', color: 'bg-black', icon: Flame };
    }
    return null;
  };

  const primaryBadge = getPrimaryBadge();

  // Stock badge (shows alongside or instead of primary badge)
  const getStockBadge = () => {
    if (product.stock === 'low_stock') {
      return { text: 'Low Stock', color: 'bg-amber-500' };
    }
    if (product.stock === 'out_of_stock') {
      return { text: 'Sold Out', color: 'bg-gray-600' };
    }
    return null;
  };

  const stockBadge = getStockBadge();

  return (
    <div
      ref={cardRef}
      onClick={() => onClick && onClick(product)}
      className={`product-card relative aspect-square border-r border-b border-black group overflow-hidden bg-white cursor-none transition-all duration-700 ease-out ${isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-8'
        } ${product.stock === 'out_of_stock' ? 'grayscale opacity-80' : ''}`}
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

      {/* Badge Stack - Top Left */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
        {/* Primary Badge (New, Best Seller, Sale) */}
        {primaryBadge && (
          <div className={`${primaryBadge.color} text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 flex items-center gap-1.5`}>
            {primaryBadge.icon && <primaryBadge.icon className="w-3 h-3" />}
            {primaryBadge.text}
          </div>
        )}

        {/* Stock Badge */}
        {stockBadge && (
          <div className={`${stockBadge.color} text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1`}>
            {stockBadge.text}
          </div>
        )}

        {/* Tags (sustainable, limited-edition, exclusive) */}
        {product.tags?.includes('limited-edition') && !primaryBadge && (
          <div className="bg-purple-600 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1">
            Limited Edition
          </div>
        )}
        {product.tags?.includes('exclusive') && !primaryBadge && (
          <div className="bg-indigo-600 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1">
            Exclusive
          </div>
        )}
      </div>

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
        {product.stock !== 'out_of_stock' && (
          <button
            onClick={handleQuickViewClick}
            className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-sm border border-black text-gray-800 transition-all duration-300 hover:bg-black hover:text-white ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
          >
            <Eye className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Quick View</span>
          </button>
        )}

        {/* Sold Out Overlay */}
        {product.stock === 'out_of_stock' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-white/90 backdrop-blur-sm border border-black px-6 py-3 text-sm font-bold uppercase tracking-wider">
              Notify Me
            </span>
          </div>
        )}
      </div>

      {/* Color Swatches (if available) */}
      {product.colors && product.colors.length > 1 && (
        <div className={`absolute bottom-14 left-4 flex gap-1.5 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          {product.colors.slice(0, 4).map((color, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-[10px] text-gray-500 ml-1">+{product.colors.length - 4}</span>
          )}
        </div>
      )}

      {/* Price Tag - Bottom Right */}
      <div className={`absolute bottom-4 right-4 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
        <div className="flex items-center gap-2">
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
          <span className={`text-sm font-bold ${product.isSale ? 'text-red-500' : ''}`}>
            ${product.price}
          </span>
        </div>
      </div>

      {/* Social Proof - Sold Count */}
      {product.isBestSeller && product.soldCount && (
        <div className={`absolute bottom-4 left-4 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          <span className="text-[10px] text-gray-500">
            {product.soldCount.toLocaleString()} sold
          </span>
        </div>
      )}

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