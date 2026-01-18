import React, { useState, useEffect, useRef } from 'react';
import { X, Search as SearchIcon } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

interface SearchProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

export const Search: React.FC<SearchProps> = ({ isOpen, onClose, onProductClick }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const filteredProducts = query 
    ? PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Search Panel */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[600px] bg-white z-[60] transform transition-transform duration-300 ease-in-out border-l border-black flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header with Input */}
        <div className="flex items-center p-6 border-b border-black gap-4">
          <SearchIcon className="w-5 h-5 text-black" />
          <input 
            ref={inputRef}
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-xl font-medium outline-none placeholder:text-gray-300"
          />
          <button onClick={onClose} className="hover:rotate-90 transition-transform duration-300">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {query.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-sm uppercase tracking-widest">
              Start typing to search
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-sm uppercase tracking-widest">
              No results found for "{query}"
            </div>
          ) : (
            <div className="grid grid-cols-2">
              {filteredProducts.map(product => (
                <div key={product.id} className="border-b border-black odd:border-r">
                   <ProductCard 
                     product={product} 
                     onClick={(p) => {
                       onProductClick(p);
                       onClose();
                     }}
                   />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};