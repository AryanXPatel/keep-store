import React, { useState, useEffect } from 'react';
import { Menu, User, Search, ShoppingBag, Heart } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  onOpenWishlist: () => void;
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCart,
  onOpenMenu,
  onOpenSearch,
  onOpenAuth,
  onOpenWishlist,
  cartCount,
  wishlistCount,
  onGoHome
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-black transition-all duration-500 ease-out ${isScrolled
        ? 'bg-white/90 backdrop-blur-xl shadow-sm'
        : 'bg-white'
        }`}
    >
      <div className="flex justify-between items-center h-16 px-6">
        {/* Left: Hamburger with hover effect */}
        <button
          onClick={onOpenMenu}
          className="p-2 -ml-2 group relative"
          aria-label="Open menu"
        >
          <Menu
            className="w-6 h-6 stroke-black transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.5}
          />
          {/* Hover ring */}
          <span className="absolute inset-0 rounded-full bg-black/5 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
        </button>

        {/* Center: Logo with enhanced styling */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={onGoHome}
            className="group relative border border-black rounded-full px-7 py-1.5 cursor-pointer overflow-hidden"
          >
            {/* Background fill animation */}
            <span className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left"></span>

            {/* Logo text */}
            <span className="relative font-display italic font-bold text-xl tracking-tight group-hover:text-white transition-colors duration-300">
              Keep
            </span>
          </button>
        </div>

        {/* Right: Icons with enhanced interactions */}
        <div className="flex items-center gap-1">
          {/* User Icon */}
          <button
            onClick={onOpenAuth}
            className="p-3 group relative"
            aria-label="Account"
          >
            <User
              className="w-5 h-5 stroke-black transition-all duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full bg-black/5 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
          </button>

          {/* Search Icon */}
          <button
            onClick={onOpenSearch}
            className="p-3 group relative"
            aria-label="Search"
          >
            <Search
              className="w-5 h-5 stroke-black transition-all duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full bg-black/5 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={onOpenWishlist}
            className="p-3 group relative"
            aria-label={`Wishlist with ${wishlistCount} items`}
          >
            <Heart
              className="w-5 h-5 stroke-black transition-all duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full bg-black/5 scale-0 group-hover:scale-100 transition-transform duration-300"></span>

            {/* Wishlist count badge */}
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center animate-bounce-in">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon with count badge */}
          <button
            onClick={onOpenCart}
            className="p-3 group relative"
            aria-label={`Cart with ${cartCount} items`}
          >
            <ShoppingBag
              className="w-5 h-5 stroke-black transition-all duration-300 group-hover:scale-110"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full bg-black/5 scale-0 group-hover:scale-100 transition-transform duration-300"></span>

            {/* Cart count badge */}
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[9px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center animate-bounce-in">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};