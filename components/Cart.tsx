import React from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout?: () => void;
}

export const Cart: React.FC<CartProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const FREE_SHIPPING_THRESHOLD = 250;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className={`fixed inset-0 overlay-backdrop z-50 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[460px] bg-white z-[60] border-l border-black flex flex-col transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-black">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            <h2 className="text-lg font-bold tracking-[0.1em] uppercase">Your Bag</h2>
            <span className="text-sm text-gray-400">({items.length})</span>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="p-5 bg-[#FAFAF8] border-b border-black">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] uppercase tracking-wider font-medium">
              {remaining > 0
                ? <>Add <span className="font-bold">${remaining.toFixed(0)}</span> for free shipping</>
                : <span className="text-green-600 font-bold">Free shipping unlocked!</span>
              }
            </p>
            {remaining > 0 && (
              <span className="text-[10px] text-gray-400">${subtotal.toFixed(0)} / ${FREE_SHIPPING_THRESHOLD}</span>
            )}
          </div>
          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${progress >= 100 ? 'bg-green-500' : 'bg-black'
                }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-6 py-12">
              <div className="w-20 h-20 border border-gray-200 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-gray-300" strokeWidth={1} />
              </div>
              <div className="text-center">
                <p className="text-gray-600 font-medium mb-2">Your bag is empty</p>
                <p className="text-sm text-gray-400">Add items to get started</p>
              </div>
              <button
                onClick={onClose}
                className="text-xs font-bold uppercase tracking-[0.15em] border-b border-black pb-1 hover:opacity-60 transition-opacity"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={item.id}
                className="flex gap-5 pb-6 border-b border-gray-100 last:border-0"
                style={{
                  animation: 'fadeInUp 0.5s ease-out forwards',
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Image */}
                <div className="w-24 h-28 bg-gray-50 border border-gray-100 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-sm text-black leading-tight">{item.name}</h3>
                      <span className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">${item.price.toFixed(2)} each</p>
                  </div>

                  {/* Bottom row: Quantity + Remove */}
                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" strokeWidth={2} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-3 h-3" strokeWidth={2} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[10px] text-gray-400 uppercase tracking-wider hover:text-black transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-black p-6 bg-white space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold tracking-[0.15em] uppercase text-gray-500">Subtotal</span>
              <span className="text-2xl font-bold">${subtotal.toFixed(2)}</span>
            </div>

            <p className="text-[10px] text-gray-400 text-center">
              Shipping and taxes calculated at checkout
            </p>

            {/* Checkout Button */}
            <button
              onClick={onCheckout}
              className="group w-full h-14 bg-black text-white flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] btn-magnetic overflow-hidden relative"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black"></span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-3">
                Checkout
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};