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
}

export const Home: React.FC<HomeProps> = ({ products, onProductClick, onNavigateCatalog, onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      <Hero onShopNow={onNavigateCatalog} />
      
      <div className="border-b border-black py-8 flex items-center justify-center bg-white sticky top-16 z-30">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em]">Latest Collection</h2>
      </div>

      <Grid products={products} onProductClick={onProductClick} />
      
      <Newsletter />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};