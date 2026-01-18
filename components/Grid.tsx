import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../types';

interface GridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  isInWishlist?: (id: number) => boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const Grid: React.FC<GridProps> = ({
  products,
  onProductClick,
  onQuickView,
  isInWishlist,
  onToggleWishlist
}) => {
  return (
    <div className="w-full border-t border-l border-black">
      {/* 
         Grid Layout Logic:
         - Mobile: 2 columns (grid-cols-2)
         - Tablet: 2 columns (md:grid-cols-2)
         - Desktop: 4 columns (lg:grid-cols-4)
      */}
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={onProductClick}
            onQuickView={onQuickView}
            index={index}
            isInWishlist={isInWishlist ? isInWishlist(product.id) : false}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>

      {/* End of Collection - Enhanced */}
      <div className="w-full border-b border-r border-black py-16 flex flex-col items-center justify-center space-y-4 bg-gradient-to-b from-white to-gray-50/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-gray-200"></div>
          <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 uppercase">End of Collection</p>
          <div className="w-12 h-[1px] bg-gray-200"></div>
        </div>
        <p className="text-xs text-gray-400">{products.length} pieces</p>
      </div>
    </div>
  );
};