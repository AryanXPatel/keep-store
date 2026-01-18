import React from 'react';
import { CheckCircle, X } from 'lucide-react';

interface ToastProps {
  isVisible: boolean;
  message: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ isVisible, message, onClose }) => {
  // Auto close after 3 seconds
  React.useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
    >
      <div className="flex items-center gap-3 px-5 py-3.5 bg-black text-white shadow-2xl rounded-full">
        <CheckCircle className="w-4 h-4 text-green-400" strokeWidth={2} />
        <span className="text-sm font-medium tracking-wide">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};