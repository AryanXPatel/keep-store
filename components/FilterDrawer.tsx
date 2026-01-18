import React from 'react';
import { X } from 'lucide-react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  priceRange: { min: number; max: number };
  onSetPriceRange: (range: { min: number; max: number }) => void;
  sortBy: string;
  onSetSortBy: (sort: string) => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({ 
  isOpen, 
  onClose, 
  categories,
  selectedCategory,
  onSelectCategory,
  priceRange,
  onSetPriceRange,
  sortBy,
  onSetSortBy
}) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Filter Panel */}
      <div className={`fixed top-0 right-0 h-full w-[300px] bg-white z-[60] transform transition-transform duration-300 ease-in-out border-l border-black flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex items-center justify-between p-6 border-b border-black">
          <h2 className="text-xl font-bold tracking-widest uppercase">Filter & Sort</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform duration-300">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">Category</h3>
            <div className="space-y-2">
              <button
                onClick={() => onSelectCategory(null)}
                className={`block w-full text-left text-sm uppercase tracking-wider py-1 transition-colors ${selectedCategory === null ? 'font-bold text-black' : 'text-gray-500 hover:text-black'}`}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`block w-full text-left text-sm uppercase tracking-wider py-1 transition-colors ${selectedCategory === cat ? 'font-bold text-black' : 'text-gray-500 hover:text-black'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">Sort By</h3>
            <div className="space-y-2">
              {['featured', 'price-asc', 'price-desc'].map((option) => (
                <button
                  key={option}
                  onClick={() => onSetSortBy(option)}
                  className={`block w-full text-left text-sm uppercase tracking-wider py-1 transition-colors ${sortBy === option ? 'font-bold text-black' : 'text-gray-500 hover:text-black'}`}
                >
                  {option === 'featured' && 'Featured'}
                  {option === 'price-asc' && 'Price: Low to High'}
                  {option === 'price-desc' && 'Price: High to Low'}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">Price Range</h3>
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <label className="text-[10px] text-gray-500 uppercase">Min</label>
                <input 
                  type="number" 
                  value={priceRange.min}
                  onChange={(e) => onSetPriceRange({ ...priceRange, min: Number(e.target.value) })}
                  className="w-full border border-black p-2 text-sm focus:outline-none"
                />
              </div>
              <span className="mt-4">-</span>
              <div className="flex-1">
                <label className="text-[10px] text-gray-500 uppercase">Max</label>
                <input 
                  type="number" 
                  value={priceRange.max}
                  onChange={(e) => onSetPriceRange({ ...priceRange, max: Number(e.target.value) })}
                  className="w-full border border-black p-2 text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

        </div>
        
        <div className="p-6 border-t border-black">
            <button 
                onClick={onClose}
                className="w-full h-12 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity"
            >
                View Results
            </button>
        </div>
      </div>
    </>
  );
};