import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-black text-white py-2 overflow-hidden whitespace-nowrap border-b border-black select-none z-50 relative">
      <div className="flex animate-marquee w-fit">
        {/* Repeat the text enough times to fill typical screens and loop smoothly */}
        {[...Array(20)].map((_, i) => (
          <span key={i} className="mx-8 font-bold text-xs tracking-wider uppercase">
            30% OFF SALE LIVE!!
          </span>
        ))}
      </div>
    </div>
  );
};