import React from 'react';
import { Hero } from './Hero';
import { Grid } from './Grid';
import { Newsletter } from './Newsletter';
import { Footer } from './Footer';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onNavigateCatalog: () => void;
  onNavigate: (page: string) => void;
  onQuickView?: (product: Product) => void;
  isInWishlist?: (id: number) => boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({
  products,
  onProductClick,
  onNavigateCatalog,
  onNavigate,
  onQuickView,
  isInWishlist,
  onToggleWishlist
}) => {
  return (
    <div className="flex flex-col w-full">
      <Hero onShopNow={onNavigateCatalog} />

      {/* Section Header - Enhanced with animation */}
      <div className="border-b border-black py-8 flex items-center justify-center bg-white sticky top-16 z-30">
        <div className="flex items-center gap-4">
          <div className="w-8 h-[1px] bg-gray-300"></div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em]">Latest Collection</h2>
          <div className="w-8 h-[1px] bg-gray-300"></div>
        </div>
      </div>

      <Grid
        products={products}
        onProductClick={onProductClick}
        onQuickView={onQuickView}
        isInWishlist={isInWishlist}
        onToggleWishlist={onToggleWishlist}
      />

      <Newsletter />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};