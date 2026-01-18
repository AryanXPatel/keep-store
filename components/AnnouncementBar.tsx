import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-black text-white py-2.5 overflow-hidden whitespace-nowrap border-b border-black select-none z-50 relative group">
      {/* Gradient fade edges for infinite scroll illusion */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

      {/* Marquee content - pauses on hover */}
      <div className="flex animate-marquee w-fit group-hover:[animation-play-state:paused]">
        {/* Repeat the text enough times to fill typical screens and loop smoothly */}
        {[...Array(20)].map((_, i) => (
          <span key={i} className="mx-8 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-white rounded-full opacity-60"></span>
            <span className="font-bold text-[11px] tracking-[0.2em] uppercase">
              30% OFF SALE LIVE
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};