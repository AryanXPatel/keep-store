import React, { useState, useRef } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCursorPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onClick && onClick(product)}
      className="relative aspect-square border-r border-b border-black group overflow-hidden bg-white cursor-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <div className="w-full h-full p-12 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
          draggable={false}
        />
      </div>

      {/* Floating Label (Custom Cursor Follower) */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-10 bg-white border border-black px-3 py-1 whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            transform: 'translate(10px, 10px)', // Offset from cursor
          }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-black">
            {product.name}
          </span>
        </div>
      )}
    </div>
  );
};