import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="relative border-t border-b border-black py-20 md:py-28 px-6 bg-[#FAFAF8] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      {/* Large decorative text */}
      <div className="absolute -left-4 top-1/2 -translate-y-1/2 text-[180px] md:text-[280px] font-display italic text-black/[0.02] pointer-events-none select-none whitespace-nowrap leading-none">
        Newsletter
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-8 h-[1px] bg-gray-300"></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">Stay Updated</span>
          <div className="w-8 h-[1px] bg-gray-300"></div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display italic mb-4 leading-tight">
          Join the list
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-10 max-w-md mx-auto leading-relaxed">
          Sign up for exclusive access to new drops, limited editions, and member-only events.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className={`newsletter-input relative flex items-center border-b-2 transition-colors duration-300 ${isFocused ? 'border-black' : 'border-gray-200'
            }`}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent border-none outline-none text-base py-4 placeholder:text-gray-400"
              disabled={isSubmitted}
            />
            <button
              type="submit"
              className={`p-2 transition-all duration-300 ${isSubmitted
                  ? 'text-green-600'
                  : 'text-black hover:translate-x-1'
                }`}
              disabled={isSubmitted}
            >
              {isSubmitted ? (
                <Check className="w-5 h-5" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Success message */}
          {isSubmitted && (
            <p className="text-sm text-green-600 mt-4 animate-fade-in">
              Welcome to the list! Check your inbox.
            </p>
          )}
        </form>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-6 mt-10 text-[10px] text-gray-400 uppercase tracking-wider">
          <span>No Spam</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>Weekly Updates</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>Unsubscribe Anytime</span>
        </div>
      </div>
    </div>
  );
};