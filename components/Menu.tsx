import React from 'react';
import { X, ChevronRight } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'home' | 'catalog' | 'lookbook') => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const menuItems = [
    { label: 'Shop All', view: 'catalog' as const, tag: 'New' },
    { label: 'New Arrivals', view: 'catalog' as const },
    { label: 'Collections', view: 'lookbook' as const, tag: 'Featured' },
    { label: 'Best Sellers', view: 'catalog' as const },
    { label: 'Accessories', view: 'catalog' as const },
    { label: 'Sale', view: 'catalog' as const, tag: '30% Off' },
  ];

  const handleNavigate = (view: 'home' | 'catalog' | 'lookbook') => {
    onNavigate(view);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 overlay-backdrop z-50 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-full md:w-[420px] bg-white z-[60] border-r border-black flex flex-col transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-black">
          <span className="font-display italic font-bold text-2xl">Menu</span>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6">
          <ul className="space-y-0">
            {menuItems.map((item, index) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavigate(item.view)}
                  className="w-full flex items-center justify-between px-8 py-5 text-left hover:bg-gray-50 transition-colors group"
                  style={{
                    animation: isOpen ? `fadeInUp 0.5s ease-out forwards` : 'none',
                    animationDelay: `${index * 80}ms`,
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-gray-300 font-medium">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-2xl font-medium tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {item.label}
                    </span>
                    {item.tag && (
                      <span className="px-2 py-0.5 bg-black text-white text-[9px] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <ChevronRight
                    className="w-5 h-5 text-gray-300 group-hover:text-black group-hover:translate-x-1 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-8 border-t border-black">
          <div className="flex flex-col gap-4 mb-8">
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-black link-underline transition-colors w-fit"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-black link-underline transition-colors w-fit"
            >
              Contact
            </a>
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-black link-underline transition-colors w-fit"
            >
              Store Locator
            </a>
          </div>

          {/* Social / Newsletter CTA */}
          <div className="pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Follow Us</p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:opacity-60 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-60 transition-opacity">TikTok</a>
              <a href="#" className="hover:opacity-60 transition-opacity">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};