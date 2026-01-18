import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="w-full flex flex-col md:flex-row border-b border-black md:h-[85vh] min-h-[600px]">
      {/* Image Section - Dramatic Reveal */}
      <div className="w-full md:w-2/3 h-[450px] md:h-full border-b md:border-b-0 md:border-r border-black relative overflow-hidden group">
        {/* Animated Image Container */}
        <div className="absolute inset-0 animate-clip-reveal">
          <img 
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
            alt="Summer 2025 Campaign" 
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        </div>
        
        {/* Campaign Tag - Floating */}
        <div className="absolute bottom-8 left-8 text-white animate-fade-in-up delay-500">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-white/60"></div>
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-80">Campaign</p>
          </div>
          <p className="text-4xl md:text-5xl font-display italic tracking-tight">
            Summer / 2025
          </p>
        </div>

        {/* Corner Accent */}
        <div className="absolute top-6 left-6 animate-fade-in delay-700">
          <div className="w-12 h-12 border border-white/30 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold tracking-widest">01</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full md:w-1/3 flex flex-col bg-white">
        <div className="flex-1 p-10 md:p-14 flex flex-col justify-center items-start">
          {/* Tag */}
          <div className="animate-fade-in-up delay-200">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-black rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8 hover:bg-black hover:text-white transition-colors cursor-pointer">
              <span className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></span>
              New Arrivals
            </span>
          </div>
          
          {/* Headline - Dramatic Typography */}
          <div className="animate-fade-in-up delay-300">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-8">
              <span className="block">Redefining</span>
              <span className="block font-display italic text-6xl md:text-7xl lg:text-8xl mt-1">Basics.</span>
            </h1>
          </div>
          
          {/* Description */}
          <div className="animate-fade-in-up delay-400">
            <p className="text-sm text-gray-500 leading-relaxed mb-10 max-w-[280px]">
              Timeless silhouettes crafted from premium sustainable materials. 
              Designed for the modern individual who values quality over quantity.
            </p>
          </div>
          
          {/* CTA Button - Magnetic Effect */}
          <div className="animate-fade-in-up delay-500 w-full md:w-auto">
            <button 
              onClick={onShopNow}
              className="group relative w-full md:w-auto px-10 py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.25em] overflow-hidden btn-magnetic"
            >
              {/* Button Background Animation */}
              <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black"></span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              
              {/* Button Content */}
              <span className="relative flex items-center justify-center gap-3">
                Shop Collection
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        </div>
        
        {/* Sub-grid in Hero - Enhanced */}
        <div className="h-28 border-t border-black grid grid-cols-2">
          <div className="border-r border-black flex items-center justify-center p-4 text-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group">
            <div className="animate-fade-in delay-600">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Free Shipping</span>
              <span className="text-[10px] text-gray-400 group-hover:text-gray-300 transition-colors">Orders $100+</span>
            </div>
          </div>
          <div className="flex items-center justify-center p-4 text-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group">
            <div className="animate-fade-in delay-700">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Easy Returns</span>
              <span className="text-[10px] text-gray-400 group-hover:text-gray-300 transition-colors">30 Days Free</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};