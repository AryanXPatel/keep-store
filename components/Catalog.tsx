import React, { useState, useMemo } from 'react';
import { Grid } from './Grid';
import { FilterDrawer } from './FilterDrawer';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface CatalogProps {
  onProductClick: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ onProductClick }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('featured');

  // Extract unique categories
  const categories = useMemo(() => 
    Array.from(new Set(PRODUCTS.map(p => p.category).filter(Boolean) as string[])),
  []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // Category Filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price Filter
    result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    // Sorting
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-128px)]">
      {/* Catalog Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-t border-black md:border-t-0 sticky top-16 bg-white z-30">
        <h1 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
          {selectedCategory || 'All Products'} <span className="text-gray-300">({filteredProducts.length})</span>
        </h1>
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="px-4 py-2 border border-black text-xs font-bold uppercase hover:bg-black hover:text-white transition-colors"
        >
          Filter + Sort
        </button>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <Grid products={filteredProducts} onProductClick={onProductClick} />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
          <p className="text-xl font-medium mb-4">No products found.</p>
          <button 
            onClick={() => {
              setSelectedCategory(null);
              setPriceRange({ min: 0, max: 1000 });
              setSortBy('featured');
            }}
            className="text-xs font-bold uppercase underline"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Filter Drawer */}
      <FilterDrawer 
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        priceRange={priceRange}
        onSetPriceRange={setPriceRange}
        sortBy={sortBy}
        onSetSortBy={setSortBy}
      />
    </div>
  );
};