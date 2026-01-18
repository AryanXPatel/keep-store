import React from 'react';
import { X } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'home' | 'catalog') => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const handleNav = (view: 'home' | 'catalog') => {
    onNavigate(view);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Menu Panel */}
      <div className={`fixed top-0 left-0 h-full w-[300px] md:w-[400px] bg-black text-white z-[60] transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex justify-end p-6">
          <button onClick={onClose} className="hover:rotate-90 transition-transform duration-300">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col px-12 space-y-8 mt-12">
          <button 
            onClick={() => handleNav('home')}
            className="text-left text-2xl font-bold tracking-widest uppercase hover:text-gray-400 transition-colors"
          >
            Home
          </button>
          <button 
            onClick={() => handleNav('catalog')}
            className="text-left text-2xl font-bold tracking-widest uppercase hover:text-gray-400 transition-colors"
          >
            Catalog
          </button>
          <button 
            className="text-left text-2xl font-bold tracking-widest uppercase hover:text-gray-400 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </>
  );
};