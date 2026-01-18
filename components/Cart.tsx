import React from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
}

export const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem 
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const FREE_SHIPPING_THRESHOLD = 250;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-over Panel */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-[60] transform transition-transform duration-300 ease-in-out border-l border-black flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-black">
          <h2 className="text-xl font-bold tracking-widest uppercase">Cart</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform duration-300">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="p-6 bg-gray-50 border-b border-black">
          <p className="text-xs text-center mb-3 uppercase tracking-wider font-medium">
            {remaining > 0 
              ? <span>You are <span className="font-bold">${remaining.toFixed(2)}</span> away from free shipping</span>
              : <span className="font-bold text-green-600">You've unlocked free shipping!</span>
            }
          </p>
          <div className="w-full h-2 bg-gray-200 overflow-hidden">
            <div 
              className="h-full bg-black transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4">
              <p className="text-gray-400 font-medium">Your cart is empty.</p>
              <button onClick={onClose} className="text-xs font-bold uppercase underline">Start Shopping</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 animate-fade-in">
                {/* Image */}
                <div className="w-24 h-32 border border-gray-200 bg-gray-50 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-sm text-black">{item.name}</h3>
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-xs text-gray-400 underline hover:text-black"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  
                  {/* Quantity Control */}
                  <div className="flex items-center gap-4 mt-4">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-black p-6 bg-white">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">Subtotal</span>
            <span className="text-xl font-bold">${subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
            Checkout
          </button>
        </div>

      </div>
    </>
  );
};