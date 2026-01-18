import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { Grid } from './Grid';
import { PRODUCTS } from '../data/products';
import { Heart, Ruler, Truck, RefreshCw, Shield } from 'lucide-react';
import { ImageGallery } from './ImageGallery';
import { StockBadge } from './StockBadge';
import { ReviewsSection } from './ReviewsSection';
import { RecentlyViewed } from './RecentlyViewed';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

interface ProductPageProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  isInWishlist?: boolean;
  onToggleWishlist?: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  onAddToCart,
  onProductClick,
  isInWishlist = false,
  onToggleWishlist
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const { recentlyViewed, addViewed } = useRecentlyViewed();

  // Track viewed products
  useEffect(() => {
    addViewed(product);
  }, [product.id]);

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  // Set default selected size
  useEffect(() => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product.sizes]);

  const sizes = product.sizes || ['S', 'M', 'L', 'XL'];
  const galleryImages = product.images && product.images.length > 0
    ? product.images
    : [product.image, product.image, product.image]; // Fallback to main image

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-64px)]">
      {/* Main Product Split */}
      <div className="flex flex-col lg:flex-row w-full border-b border-black">

        {/* Left Column: Image Gallery */}
        <div className="w-full lg:w-[55%] border-r border-black bg-white p-6 lg:p-10">
          <ImageGallery images={galleryImages} productName={product.name} />
        </div>

        {/* Right Column: Details (Sticky) */}
        <div className="w-full lg:w-[45%] flex flex-col bg-white">
          <div className="sticky top-16 p-8 md:p-10 lg:p-12 h-fit">
            {/* Breadcrumb & Stock */}
            <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs font-medium text-gray-400 tracking-widest uppercase">
                / {product.category || 'Collection'}
              </span>
              <StockBadge stock={product.stock} />
            </div>

            {/* Product Name */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display italic text-black mb-4 tracking-tight leading-[1.1]">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-2xl font-bold text-black mb-8">
              ${product.price.toFixed(2)}
            </p>

            {/* Description */}
            <div className="mb-10 border-t border-b border-gray-100 py-8">
              <h3 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">Description</h3>
              <p className="text-sm leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Select Size</h3>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-600 hover:text-black transition-colors group"
                >
                  <Ruler className="w-4 h-4 group-hover:rotate-12 transition-transform" strokeWidth={1.5} />
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={product.stock === 'out_of_stock'}
                    className={`min-w-[48px] h-12 px-3 border flex items-center justify-center text-sm font-bold transition-all duration-300 ${selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black disabled:opacity-50 disabled:cursor-not-allowed'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <button
                  onClick={() => onAddToCart(product)}
                  disabled={product.stock === 'out_of_stock'}
                  className="flex-1 h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300"></span>
                  <span className="relative">
                    {product.stock === 'out_of_stock' ? 'Out of Stock' : 'Add to Bag'}
                  </span>
                </button>
                {onToggleWishlist && (
                  <button
                    onClick={onToggleWishlist}
                    className={`w-14 h-14 border flex items-center justify-center transition-all duration-300 ${isInWishlist
                        ? 'border-red-200 bg-red-50'
                        : 'border-black hover:bg-black hover:text-white'
                      }`}
                    aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart
                      className={`w-5 h-5 transition-transform duration-300 hover:scale-110 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`}
                      strokeWidth={1.5}
                    />
                  </button>
                )}
              </div>

              {/* Free Shipping Note */}
              <p className="text-[10px] text-center text-gray-400 uppercase tracking-wider mt-1">
                Free shipping on orders over $250
              </p>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-8 border-t border-gray-100">
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">30-Day Returns</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Secure Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <ReviewsSection reviews={product.reviews} productName={product.name} />
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 1 && (
        <RecentlyViewed
          products={recentlyViewed}
          onProductClick={onProductClick}
          currentProductId={product.id}
        />
      )}

      {/* Recommendations Section */}
      <div>
        <div className="py-12 px-6 border-b border-black flex items-center justify-center bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-gray-300"></div>
            <h3 className="text-xl font-display italic tracking-tight">You might also like</h3>
            <div className="w-8 h-[1px] bg-gray-300"></div>
          </div>
        </div>
        <Grid products={PRODUCTS.filter(p => p.id !== product.id).slice(0, 4)} onProductClick={onProductClick} />
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="bg-white max-w-lg w-full max-h-[80vh] overflow-y-auto animate-bounce-in"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-2xl font-display italic">Size Guide</h2>
              <button
                onClick={() => setShowSizeGuide(false)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-4">Measurements (inches)</h3>
                <div className="border border-gray-200 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left py-3 px-4 font-bold text-xs uppercase tracking-wider">Size</th>
                        <th className="text-center py-3 px-4 font-bold text-xs uppercase tracking-wider">Chest</th>
                        <th className="text-center py-3 px-4 font-bold text-xs uppercase tracking-wider">Waist</th>
                        <th className="text-center py-3 px-4 font-bold text-xs uppercase tracking-wider">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50 transition-colors"><td className="py-3 px-4 font-medium">S</td><td className="text-center py-3 px-4">36-38</td><td className="text-center py-3 px-4">28-30</td><td className="text-center py-3 px-4">27</td></tr>
                      <tr className="hover:bg-gray-50 transition-colors"><td className="py-3 px-4 font-medium">M</td><td className="text-center py-3 px-4">38-40</td><td className="text-center py-3 px-4">30-32</td><td className="text-center py-3 px-4">28</td></tr>
                      <tr className="hover:bg-gray-50 transition-colors"><td className="py-3 px-4 font-medium">L</td><td className="text-center py-3 px-4">40-42</td><td className="text-center py-3 px-4">32-34</td><td className="text-center py-3 px-4">29</td></tr>
                      <tr className="hover:bg-gray-50 transition-colors"><td className="py-3 px-4 font-medium">XL</td><td className="text-center py-3 px-4">42-44</td><td className="text-center py-3 px-4">34-36</td><td className="text-center py-3 px-4">30</td></tr>
                      <tr className="hover:bg-gray-50 transition-colors"><td className="py-3 px-4 font-medium">XXL</td><td className="text-center py-3 px-4">44-46</td><td className="text-center py-3 px-4">36-38</td><td className="text-center py-3 px-4">31</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-gray-50 p-5 border border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3">How to Measure</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">Chest:</span>
                    <span>Measure around the fullest part of your chest, keeping the tape horizontal.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">Waist:</span>
                    <span>Measure around your natural waistline, at the narrowest point.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">Length:</span>
                    <span>Measure from the highest point of the shoulder to the hem.</span>
                  </li>
                </ul>
              </div>

              <p className="text-xs text-gray-400 text-center mt-6">
                Model is 6'1" / 185cm wearing size M
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};