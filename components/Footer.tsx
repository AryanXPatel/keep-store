import React from 'react';
import { Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-black border-t border-black">
      {/* Main Footer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-black border-b border-black">
        {/* Brand Column */}
        <div className="p-8 md:p-10 flex flex-col justify-between min-h-[240px] md:min-h-[260px]">
          <div>
            <button
              onClick={() => onNavigate('home')}
              className="font-display italic font-bold text-3xl tracking-tight hover:opacity-60 transition-opacity"
            >
              Keep
            </button>
            <p className="text-sm text-gray-500 mt-4 leading-relaxed max-w-[200px]">
              Timeless essentials for the modern individual.
            </p>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400">
            © {currentYear} Keep Store
          </span>
        </div>

        {/* Shop Column */}
        <div className="p-8 md:p-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-5 text-gray-400">Shop</h3>
          <ul className="space-y-3">
            {[
              { label: 'New Arrivals', page: 'new-arrivals' },
              { label: 'Best Sellers', page: 'best-sellers' },
              { label: 'All Products', page: 'catalog' },
              { label: 'Accessories', page: 'catalog-accessories' },
              { label: 'Sale', page: 'sale' },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className="text-sm text-gray-600 hover:text-black link-underline transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Column */}
        <div className="p-8 md:p-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-5 text-gray-400">Company</h3>
          <ul className="space-y-3">
            {[
              { label: 'About Us', page: 'about' },
              { label: 'Contact', page: 'contact' },
              { label: 'Store Locator', page: 'stores' },
              { label: 'Careers', page: 'about' },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className="text-sm text-gray-600 hover:text-black link-underline transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Column */}
        <div className="p-8 md:p-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-5 text-gray-400">Support</h3>
          <ul className="space-y-3">
            {[
              { label: 'FAQ', page: 'faq' },
              { label: 'Shipping & Returns', page: 'shipping' },
              { label: 'Terms of Service', page: 'terms' },
              { label: 'Privacy Policy', page: 'privacy' },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => onNavigate(item.page)}
                  className="text-sm text-gray-600 hover:text-black link-underline transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect Column */}
        <div className="p-8 md:p-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-5 text-gray-400">Connect</h3>
          <ul className="space-y-3 mb-6">
            {['Instagram', 'TikTok', 'Twitter', 'Pinterest'].map((platform) => (
              <li key={platform}>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-black link-underline transition-colors"
                >
                  {platform}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-6">
            <a
              href="#"
              className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <Twitter className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Brand Statement */}
      <div className="py-6 px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-2xl md:text-3xl font-display italic text-gray-200 select-none">
          Designed with intent.
        </p>
        <div className="flex items-center gap-6 text-[10px] text-gray-400 uppercase tracking-wider">
          <span>Los Angeles</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>New York</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>London</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>Tokyo</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>Paris</span>
        </div>
      </div>
    </footer>
  );
};