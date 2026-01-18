import React from 'react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="w-full flex flex-col md:flex-row border-b border-black md:h-[600px]">
      {/* Image Section */}
      <div className="w-full md:w-2/3 h-[400px] md:h-full border-b md:border-b-0 md:border-r border-black relative overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
          alt="Campaign" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute bottom-6 left-6 text-white">
            <p className="text-xs font-bold tracking-widest uppercase mb-2">Campaign</p>
            <p className="text-3xl font-serif italic">Summer / 2025</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full md:w-1/3 flex flex-col">
        <div className="flex-1 p-12 flex flex-col justify-center items-start bg-white">
          <span className="inline-block px-3 py-1 border border-black rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
            New Arrivals
          </span>
          <h1 className="text-4xl md:text-5xl font-medium mb-6 leading-tight">
            Redefining <br/>
            <span className="font-serif italic">Basics.</span>
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed mb-8 max-w-xs">
            Timeless silhouettes crafted from premium sustainable materials. 
            Designed for the modern individual who values quality over quantity.
          </p>
          <button 
            onClick={onShopNow}
            className="px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity w-full md:w-auto"
          >
            Shop Collection
          </button>
        </div>
        
        {/* Sub-grid in Hero */}
        <div className="h-32 border-t border-black grid grid-cols-2">
            <div className="border-r border-black flex items-center justify-center p-4 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-xs font-bold uppercase tracking-widest">Free Shipping</span>
            </div>
            <div className="flex items-center justify-center p-4 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                 <span className="text-xs font-bold uppercase tracking-widest">Returns</span>
            </div>
        </div>
      </div>
    </div>
  );
};