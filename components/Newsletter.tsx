import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <div className="border-t border-b border-black py-16 px-6 bg-[#F5F5F5]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-medium mb-4">Join the list</h2>
        <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
          Sign up for exclusive access to new drops, sales, and events.
        </p>
        
        <form className="flex max-w-md mx-auto border-b border-black pb-2" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-400 py-2"
          />
          <button className="text-black hover:opacity-60 transition-opacity">
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};