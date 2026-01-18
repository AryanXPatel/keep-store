import React, { useState, useMemo } from 'react';
import { Grid } from './Grid';
import { FilterDrawer } from './FilterDrawer';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface CatalogProps {
  onProductClick: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  isInWishlist?: (id: number) => boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({
  onProductClick,
  onQuickView,
  isInWishlist,
  onToggleWishlist
}) => {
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
        <Grid
          products={filteredProducts}
          onProductClick={onProductClick}
          onQuickView={onQuickView}
          isInWishlist={isInWishlist}
          onToggleWishlist={onToggleWishlist}
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <span className="text-3xl">🔍</span>
          </div>
          <p className="text-xl font-medium mb-2">No products found</p>
          <p className="text-sm text-gray-500 mb-6">Try adjusting your filters</p>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setPriceRange({ min: 0, max: 1000 });
              setSortBy('featured');
            }}
            className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors"
          >
            Clear All Filters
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