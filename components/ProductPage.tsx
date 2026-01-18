import React, { useEffect } from 'react';
import { Product } from '../types';
import { Grid } from './Grid'; // Import Grid for recommendations
import { PRODUCTS } from '../data/products';

interface ProductPageProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ product, onAddToCart, onProductClick }) => {
  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-64px)]">
      {/* Main Product Split */}
      <div className="flex flex-col lg:flex-row w-full border-b border-black">
        
        {/* Left Column: Image Grid (Editorial Style) */}
        <div className="w-full lg:w-[60%] border-r border-black bg-[#FDFDFD]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black border-b border-black md:border-b-0">
             {/* Simulating multiple angles by reusing the image with different crops/containers */}
             <div className="bg-white aspect-[4/5] flex items-center justify-center p-8 border-b md:border-b-0">
                <img 
                  src={product.image} 
                  alt={`${product.name} Front`} 
                  className="w-full h-full object-contain"
                />
             </div>
             <div className="bg-white aspect-[4/5] flex items-center justify-center p-8 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={`${product.name} Detail`} 
                  className="w-[150%] h-[150%] object-cover object-center opacity-90"
                />
             </div>
             <div className="bg-white aspect-[4/5] flex items-center justify-center p-8 md:col-span-2 border-t">
                <img 
                  src={product.image} 
                  alt={`${product.name} Lifestyle`} 
                  className="w-full h-full object-contain scale-75"
                />
             </div>
          </div>
        </div>

        {/* Right Column: Details (Sticky) */}
        <div className="w-full lg:w-[40%] flex flex-col bg-white">
          <div className="sticky top-16 p-8 md:p-12 lg:p-16 h-fit">
              <div className="mb-6">
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">/ {product.category || 'Collection'}</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-medium text-black mb-4 tracking-tight leading-tight">
                {product.name}
              </h1>
              
              <p className="text-xl font-medium text-black mb-10">
                ${product.price.toFixed(2)}
              </p>
              
              <div className="mb-12 border-t border-b border-gray-100 py-8">
                <h3 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">Description</h3>
                <p className="text-sm leading-7 text-gray-600 text-justify">
                  {product.description}
                </p>
              </div>

              {/* Size Selector Mockup */}
              <div className="mb-8">
                <h3 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-3">Select Size</h3>
                <div className="flex gap-2">
                    {['S', 'M', 'L', 'XL'].map(size => (
                        <button key={size} className="w-10 h-10 border border-black flex items-center justify-center text-xs font-bold hover:bg-black hover:text-white transition-colors">
                            {size}
                        </button>
                    ))}
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity"
                >
                  Add to Bag
                </button>
                <p className="text-[10px] text-center text-gray-400 uppercase tracking-wider mt-2">Free shipping on orders over $250</p>
              </div>
          </div>
        </div>
      </div>

      {/* Recommendations Section */}
      <div>
        <div className="py-12 px-6 border-b border-black flex items-center justify-center bg-gray-50">
            <h3 className="text-xl font-medium tracking-tight">You might also like</h3>
        </div>
        <Grid products={PRODUCTS.filter(p => p.id !== product.id).slice(0, 4)} onProductClick={onProductClick} />
      </div>
    </div>
  );
};