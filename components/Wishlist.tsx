import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from './WishlistContext';
import { Product } from '../types';

interface WishlistProps {
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
    onProductClick: (product: Product) => void;
}

export const Wishlist: React.FC<WishlistProps> = ({ isOpen, onClose, onAddToCart, onProductClick }) => {
    const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-40 overlay-backdrop transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-white border-l border-black flex flex-col transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-black">
                    <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5" strokeWidth={1.5} />
                        <h2 className="text-lg font-medium tracking-tight">Wishlist</h2>
                        <span className="text-xs text-gray-400 font-medium">({wishlist.length})</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                        <X className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                    {wishlist.length === 0 ? (
                        // Empty State
                        <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                                <Heart className="w-8 h-8 text-gray-300" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-medium mb-2">Your wishlist is empty</h3>
                            <p className="text-sm text-gray-500 mb-6 max-w-[240px]">
                                Save your favorite items here to purchase later
                            </p>
                            <button
                                onClick={onClose}
                                className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        // Wishlist Items
                        <div className="divide-y divide-gray-100">
                            {wishlist.map(product => (
                                <div key={product.id} className="p-4 flex gap-4 group">
                                    {/* Image */}
                                    <button
                                        onClick={() => {
                                            onProductClick(product);
                                            onClose();
                                        }}
                                        className="w-24 h-24 bg-gray-50 flex-shrink-0 overflow-hidden"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                                        />
                                    </button>

                                    {/* Details */}
                                    <div className="flex-1 flex flex-col min-w-0">
                                        <button
                                            onClick={() => {
                                                onProductClick(product);
                                                onClose();
                                            }}
                                            className="text-sm font-medium text-left hover:underline truncate"
                                        >
                                            {product.name}
                                        </button>
                                        <span className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                                            {product.category}
                                        </span>
                                        <span className="text-sm font-bold mt-2">${product.price.toFixed(2)}</span>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 mt-auto pt-2">
                                            <button
                                                onClick={() => {
                                                    onAddToCart(product);
                                                    removeFromWishlist(product.id);
                                                }}
                                                className="flex-1 h-9 bg-black text-white text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
                                            >
                                                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                Add to Bag
                                            </button>
                                            <button
                                                onClick={() => removeFromWishlist(product.id)}
                                                className="w-9 h-9 border border-gray-200 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {wishlist.length > 0 && (
                    <div className="border-t border-black p-6">
                        <button
                            onClick={clearWishlist}
                            className="w-full h-12 border border-gray-300 text-xs font-bold uppercase tracking-[0.15em] text-gray-500 hover:border-black hover:text-black transition-colors"
                        >
                            Clear Wishlist
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};
