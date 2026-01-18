import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AuthProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthView = 'login' | 'register' | 'forgot-password';

export const Auth: React.FC<AuthProps> = ({ isOpen, onClose }) => {
  const [view, setView] = useState<AuthView>('login');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="bg-white w-full max-w-md relative z-10 p-8 md:p-12 border border-black shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 hover:rotate-90 transition-transform duration-300"
        >
          <X className="w-6 h-6" />
        </button>

        {view === 'login' && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold uppercase tracking-widest mb-2">Sign In</h2>
            <p className="text-sm text-gray-500 mb-8">Welcome back.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase mb-2">Email</label>
                <input type="email" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-2">Password</label>
                <input type="password" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black transition-all" />
              </div>
              <button className="w-full bg-black text-white h-12 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity">
                Sign In
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-2 text-center">
              <button 
                onClick={() => setView('forgot-password')}
                className="text-xs text-gray-500 hover:text-black underline"
              >
                Forgot your password?
              </button>
              <button 
                onClick={() => setView('register')}
                className="text-xs text-black font-bold uppercase tracking-wider hover:opacity-70"
              >
                Create Account
              </button>
            </div>
          </div>
        )}

        {view === 'register' && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold uppercase tracking-widest mb-2">Register</h2>
            <p className="text-sm text-gray-500 mb-8">Create an account.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-2">First Name</label>
                  <input type="text" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-2">Last Name</label>
                  <input type="text" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-2">Email</label>
                <input type="email" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-2">Password</label>
                <input type="password" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black" />
              </div>
              <button className="w-full bg-black text-white h-12 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity">
                Create Account
              </button>
            </form>

            <div className="mt-6 text-center">
              <button 
                onClick={() => setView('login')}
                className="text-xs text-black font-bold uppercase tracking-wider hover:opacity-70"
              >
                Back to Login
              </button>
            </div>
          </div>
        )}

        {view === 'forgot-password' && (
          <div className="animate-fade-in">
             <h2 className="text-2xl font-bold uppercase tracking-widest mb-2">Reset</h2>
             <p className="text-sm text-gray-500 mb-8">We will send you an email to reset your password.</p>
             
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase mb-2">Email</label>
                <input type="email" className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black" />
              </div>
              <button className="w-full bg-black text-white h-12 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity">
                Submit
              </button>
            </form>

            <div className="mt-6 text-center">
              <button 
                onClick={() => setView('login')}
                className="text-xs text-black font-bold uppercase tracking-wider hover:opacity-70"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};