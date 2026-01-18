import React, { useEffect } from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div 
      className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-8 py-4 flex items-center gap-3 shadow-2xl z-[80] transition-all duration-500 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white rounded-full p-0.5">
        <Check className="w-3 h-3 text-black" strokeWidth={4} />
      </div>
      <span className="text-xs font-bold uppercase tracking-widest">{message}</span>
    </div>
  );
};