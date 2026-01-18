import React, { useState } from 'react';
import { X, ChevronRight, ChevronDown, Sparkles } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
}

interface MenuItem {
  label: string;
  view: string;
  tag?: string;
  isAccent?: boolean;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('shop');

  const menuSections: MenuSection[] = [
    {
      title: 'Shop',
      items: [
        { label: 'New Arrivals', view: 'new-arrivals', tag: 'New', isAccent: true },
        { label: 'Best Sellers', view: 'best-sellers', tag: 'Popular' },
        { label: 'All Products', view: 'catalog' },
        { label: 'Sale', view: 'sale', tag: '30% Off' },
      ]
    },
    {
      title: 'Categories',
      items: [
        { label: 'Tops', view: 'catalog-tops' },
        { label: 'Bottoms', view: 'catalog-bottoms' },
        { label: 'Outerwear', view: 'catalog-outerwear' },
        { label: 'Footwear', view: 'catalog-footwear' },
        { label: 'Accessories', view: 'catalog-accessories' },
      ]
    },
    {
      title: 'Collections',
      items: [
        { label: 'Summer 2025', view: 'lookbook', tag: 'Featured' },
        { label: 'Essentials', view: 'catalog' },
      ]
    },
    {
      title: 'Company',
      items: [
        { label: 'About Us', view: 'about' },
        { label: 'Contact', view: 'contact' },
        { label: 'Store Locator', view: 'stores' },
      ]
    }
  ];

  const handleNavigate = (view: string) => {
    onNavigate(view);
    onClose();
  };

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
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
        className={`fixed top-0 left-0 h-full w-full md:w-[480px] bg-white z-[60] border-r border-black flex flex-col transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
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

        {/* Featured Banner */}
        <button
          onClick={() => handleNavigate('new-arrivals')}
          className="mx-6 mt-6 p-4 bg-[#F8F6F3] border border-black flex items-center gap-4 hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all group"
        >
          <div className="w-12 h-12 bg-black text-white flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex-1 text-left">
            <p className="font-bold text-sm">Summer 2025 Collection</p>
            <p className="text-xs text-gray-500">New arrivals just dropped</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Navigation Accordion */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuSections.map((section, sectionIndex) => (
            <div key={section.title} className="border-b border-gray-100 last:border-b-0">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  {section.title}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${expandedSection === section.title ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Section Items */}
              <div
                className={`overflow-hidden transition-all duration-300 ${expandedSection === section.title ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <ul className="pb-4">
                  {section.items.map((item, index) => (
                    <li key={item.label}>
                      <button
                        onClick={() => handleNavigate(item.view)}
                        className="w-full flex items-center justify-between px-8 py-3 text-left hover:bg-gray-50 transition-colors group"
                        style={{
                          animation: isOpen && expandedSection === section.title ? `fadeInUp 0.3s ease-out forwards` : 'none',
                          animationDelay: `${index * 50}ms`,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-lg font-medium group-hover:translate-x-2 transition-transform duration-300 ${item.isAccent ? 'text-[#E85A1C]' : ''
                            }`}>
                            {item.label}
                          </span>
                          {item.tag && (
                            <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${item.tag === '30% Off'
                                ? 'bg-red-500 text-white'
                                : item.isAccent
                                  ? 'bg-[#E85A1C] text-white'
                                  : 'bg-black text-white'
                              }`}>
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <ChevronRight
                          className="w-4 h-4 text-gray-300 group-hover:text-black group-hover:translate-x-1 transition-all duration-300"
                          strokeWidth={1.5}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-black bg-[#F8F6F3]">
          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={() => handleNavigate('faq')}
              className="text-sm text-gray-500 hover:text-black link-underline transition-colors w-fit"
            >
              FAQ
            </button>
            <button
              onClick={() => handleNavigate('shipping')}
              className="text-sm text-gray-500 hover:text-black link-underline transition-colors w-fit"
            >
              Shipping & Returns
            </button>
          </div>

          {/* Social / Newsletter CTA */}
          <div className="pt-4 border-t border-gray-200">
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