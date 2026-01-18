import React, { useMemo } from 'react';
import { Hero } from './Hero';
import { Grid } from './Grid';
import { Newsletter } from './Newsletter';
import { Footer } from './Footer';
import { Product } from '../types';
import { ArrowRight, Sparkles, TrendingUp, Package } from 'lucide-react';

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
  // Get featured products for different sections
  const newArrivals = useMemo(() =>
    products.filter(p => p.isNew).slice(0, 4),
    [products]
  );

  const bestSellers = useMemo(() =>
    products.filter(p => p.isBestSeller).slice(0, 4),
    [products]
  );

  // Get products by category for category showcase
  const categoryShowcase = useMemo(() => [
    { name: 'Tops', view: 'catalog-tops', products: products.filter(p => p.category === 'Tops').slice(0, 1) },
    { name: 'Bottoms', view: 'catalog-bottoms', products: products.filter(p => p.category === 'Bottoms').slice(0, 1) },
    { name: 'Outerwear', view: 'catalog-outerwear', products: products.filter(p => p.category === 'Outerwear').slice(0, 1) },
    { name: 'Footwear', view: 'catalog-footwear', products: products.filter(p => p.category === 'Footwear').slice(0, 1) },
    { name: 'Accessories', view: 'catalog-accessories', products: products.filter(p => p.category === 'Accessories').slice(0, 1) },
  ], [products]);

  return (
    <div className="flex flex-col w-full">
      <Hero onShopNow={onNavigateCatalog} />

      {/* New Arrivals Section */}
      <section className="border-b border-black">
        <div className="border-b border-black py-8 px-6 flex items-center justify-between bg-white">
          <div className="flex items-center gap-4">
            <Sparkles className="w-5 h-5 text-[#E85A1C]" />
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em]">New Arrivals</h2>
          </div>
          <button
            onClick={() => onNavigate('new-arrivals')}
            className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] hover:opacity-60 transition-opacity group"
          >
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <Grid
          products={newArrivals}
          onProductClick={onProductClick}
          onQuickView={onQuickView}
          isInWishlist={isInWishlist}
          onToggleWishlist={onToggleWishlist}
        />
      </section>

      {/* Category Showcase */}
      <section className="border-b border-black bg-[#F8F6F3]">
        <div className="border-b border-black py-8 px-6 flex items-center justify-center">
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-gray-300"></div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em]">Shop By Category</h2>
            <div className="w-8 h-[1px] bg-gray-300"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-black">
          {categoryShowcase.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onNavigate(cat.view)}
              className="relative aspect-[3/4] overflow-hidden group"
            >
              {cat.products[0] && (
                <img
                  src={cat.products[0].image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="text-lg md:text-xl font-bold mb-2">{cat.name}</h3>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop Now →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="border-b border-black">
        <div className="border-b border-black py-8 px-6 flex items-center justify-between bg-white">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-5 h-5" />
            <h2 className="text-[11px] font-bold uppercase tracking-[0.3em]">Best Sellers</h2>
          </div>
          <button
            onClick={() => onNavigate('best-sellers')}
            className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] hover:opacity-60 transition-opacity group"
          >
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <Grid
          products={bestSellers}
          onProductClick={onProductClick}
          onQuickView={onQuickView}
          isInWishlist={isInWishlist}
          onToggleWishlist={onToggleWishlist}
        />
      </section>

      {/* Full Collection CTA */}
      <section className="border-b border-black py-16 md:py-24 px-6 text-center bg-white">
        <div className="max-w-2xl mx-auto">
          <Package className="w-10 h-10 mx-auto mb-6 text-gray-400" />
          <h2 className="text-3xl md:text-4xl font-display italic mb-4">
            Explore the full collection
          </h2>
          <p className="text-gray-600 mb-8">
            {products.length} pieces crafted for timeless style. From everyday essentials to statement pieces.
          </p>
          <button
            onClick={onNavigateCatalog}
            className="px-10 py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.25em] hover:bg-gray-900 transition-colors inline-flex items-center gap-3 group"
          >
            Shop All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-black border-b border-black">
        {[
          { title: 'Free Shipping', subtitle: 'On orders over $100' },
          { title: 'Easy Returns', subtitle: '30 days to return' },
          { title: 'Secure Checkout', subtitle: 'SSL encrypted' },
          { title: 'Premium Quality', subtitle: 'Crafted to last' }
        ].map((badge) => (
          <div key={badge.title} className="py-8 px-6 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{badge.title}</p>
            <p className="text-[10px] text-gray-400">{badge.subtitle}</p>
          </div>
        ))}
      </section>

      <Newsletter />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};