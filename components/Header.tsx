import React from 'react';
import { Menu, User, Search, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  cartCount: number;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenCart, 
  onOpenMenu, 
  onOpenSearch, 
  onOpenAuth,
  cartCount, 
  onGoHome 
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black">
      <div className="flex justify-between items-center h-16 px-6">
        {/* Left: Hamburger */}
        <button 
          onClick={onOpenMenu}
          className="p-2 -ml-2 hover:opacity-60 transition-opacity"
        >
          <Menu className="w-6 h-6 stroke-black" strokeWidth={2} />
        </button>

        {/* Center: Logo */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div 
            onClick={onGoHome}
            className="border border-black rounded-[50%] px-6 py-1 cursor-pointer hover:bg-black hover:text-white transition-colors duration-300"
          >
            <span className="font-serif italic font-bold text-xl tracking-tight">Keep</span>
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={onOpenAuth}
            className="hover:opacity-60 transition-opacity"
          >
            <User className="w-5 h-5 stroke-black" strokeWidth={2} />
          </button>
          <button 
            onClick={onOpenSearch}
            className="hover:opacity-60 transition-opacity"
          >
            <Search className="w-5 h-5 stroke-black" strokeWidth={2} />
          </button>
          <button 
            onClick={onOpenCart}
            className="relative hover:opacity-60 transition-opacity"
          >
            <ShoppingCart className="w-5 h-5 stroke-black" strokeWidth={2} />
            {cartCount > 0 && (
              <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </div>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};