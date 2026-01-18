import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../types';

interface GridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

export const Grid: React.FC<GridProps> = ({ products, onProductClick }) => {
  return (
    <div className="w-full border-t border-l border-black">
      {/* 
         Grid Layout Logic:
         - Mobile: 1 column (grid-cols-1)
         - Tablet: 2 columns (md:grid-cols-2)
         - Desktop: 4 columns (lg:grid-cols-4)
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onClick={onProductClick}
          />
        ))}
      </div>
      
      {/* Load More / Footer area simulated to fill space if needed */}
      <div className="w-full border-b border-r border-black p-12 flex flex-col items-center justify-center space-y-4 bg-white">
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">End of Collection</p>
      </div>
    </div>
  );
};