import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white text-black border-t border-black">
      <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black border-b border-black">
        {/* Brand */}
        <div className="p-8 md:p-12 flex flex-col justify-between h-48 md:h-64">
           <span className="font-serif italic font-bold text-2xl cursor-pointer" onClick={() => onNavigate('home')}>Keep</span>
           <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">© 2025 Keep Store</span>
        </div>

        {/* Shop */}
        <div className="p-8 md:p-12">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Shop</h3>
            <ul className="space-y-4 text-sm text-gray-600">
                <li><button onClick={() => onNavigate('catalog')} className="hover:text-black">New Arrivals</button></li>
                <li><button onClick={() => onNavigate('catalog')} className="hover:text-black">Best Sellers</button></li>
                <li><button onClick={() => onNavigate('catalog')} className="hover:text-black">Accessories</button></li>
                <li><button onClick={() => onNavigate('catalog')} className="hover:text-black">Sale</button></li>
            </ul>
        </div>

        {/* Support */}
        <div className="p-8 md:p-12">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-gray-600">
                <li><button onClick={() => onNavigate('faq')} className="hover:text-black">FAQ</button></li>
                <li><button onClick={() => onNavigate('shipping')} className="hover:text-black">Shipping & Returns</button></li>
                <li><button onClick={() => onNavigate('terms')} className="hover:text-black">Terms of Service</button></li>
                <li><button onClick={() => onNavigate('privacy')} className="hover:text-black">Privacy Policy</button></li>
            </ul>
        </div>

        {/* Social */}
        <div className="p-8 md:p-12">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-4 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black">Instagram</a></li>
                <li><a href="#" className="hover:text-black">TikTok</a></li>
                <li><a href="#" className="hover:text-black">Twitter</a></li>
                <li><a href="#" className="hover:text-black">Pinterest</a></li>
            </ul>
        </div>
      </div>
      <div className="p-4 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Designed with intent.</p>
      </div>
    </footer>
  );
};