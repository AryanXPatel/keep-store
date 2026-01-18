import React, { useState, useMemo } from 'react';
import { Grid } from './Grid';
import { FilterDrawer } from './FilterDrawer';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { Sparkles, TrendingUp, Tag } from 'lucide-react';

interface CatalogProps {
  onProductClick: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  isInWishlist?: (id: number) => boolean;
  onToggleWishlist?: (product: Product) => void;
  initialFilter?: {
    category?: string;
    isNew?: boolean;
    isBestSeller?: boolean;
    isSale?: boolean;
  };
  title?: string;
}

export const Catalog: React.FC<CatalogProps> = ({
  onProductClick,
  onQuickView,
  isInWishlist,
  onToggleWishlist,
  initialFilter = {},
  title = 'All Products'
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialFilter.category || null);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('featured');
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  // Extract unique categories
  const categories = useMemo(() =>
    Array.from(new Set(PRODUCTS.map(p => p.category).filter(Boolean) as string[])),
    []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // Apply initial filter for special views (new arrivals, best sellers, sale)
    if (initialFilter.isNew) {
      result = result.filter(p => p.isNew);
    }
    if (initialFilter.isBestSeller) {
      result = result.filter(p => p.isBestSeller);
    }
    if (initialFilter.isSale) {
      result = result.filter(p => p.isSale);
    }
    if (initialFilter.category) {
      result = result.filter(p => p.category === initialFilter.category);
    }

    // Category Filter (only if no initial category)
    if (selectedCategory && !initialFilter.category) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price Filter
    result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    // In Stock Filter
    if (showInStockOnly) {
      result = result.filter(p => p.stock !== 'out_of_stock');
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === 'best-selling') {
      result = [...result].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    }

    return result;
  }, [selectedCategory, priceRange, sortBy, showInStockOnly, initialFilter]);

  // Get description based on filter type
  const getDescription = () => {
    if (initialFilter.isNew) {
      return "Fresh drops just added to the collection. Be the first to shop the latest styles.";
    }
    if (initialFilter.isBestSeller) {
      return "Our most loved pieces, proven favorites chosen by thousands of customers.";
    }
    if (initialFilter.isSale) {
      return "Premium pieces at reduced prices. Limited time only.";
    }
    if (initialFilter.category) {
      return `Explore our curated selection of ${initialFilter.category.toLowerCase()}.`;
    }
    return null;
  };

  const description = getDescription();

  // Get icon based on filter type
  const getIcon = () => {
    if (initialFilter.isNew) return <Sparkles className="w-5 h-5" />;
    if (initialFilter.isBestSeller) return <TrendingUp className="w-5 h-5" />;
    if (initialFilter.isSale) return <Tag className="w-5 h-5" />;
    return null;
  };

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-128px)]">
      {/* Category Hero (for special views) */}
      {description && (
        <div className="px-6 md:px-8 py-12 md:py-16 border-b border-black bg-[#F8F6F3]">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              {getIcon()}
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
                {initialFilter.isSale ? 'Limited Time' : 'Collection'}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display italic mb-4">{title}</h1>
            <p className="text-gray-600 max-w-xl">{description}</p>
            {initialFilter.isSale && (
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-xs font-bold uppercase tracking-wider">
                Up to 30% off select styles
              </div>
            )}
          </div>
        </div>
      )}

      {/* Catalog Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-t border-black md:border-t-0 sticky top-16 bg-white z-30">
        <h1 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
          {!description && (selectedCategory || title)} <span className="text-gray-300">({filteredProducts.length})</span>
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
              setShowInStockOnly(false);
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
        categories={initialFilter.category ? [] : categories}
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