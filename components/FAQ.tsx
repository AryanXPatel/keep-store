import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unworn items in their original packaging. Return shipping is free for orders over $250. For international orders, customers are responsible for return shipping costs."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard domestic shipping takes 3-5 business days. Express shipping is available and typically arrives within 1-2 business days. International shipping varies by location but generally takes 7-14 business days."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 100 countries worldwide. International shipping rates are calculated at checkout based on the destination and package weight. Please note that customs duties and taxes may apply."
  },
  {
    question: "How do I find my size?",
    answer: "Each product page features a detailed size guide. We recommend measuring a similar garment you own and comparing it to our measurements. If you are between sizes, we suggest sizing up for a more relaxed fit."
  },
  {
    question: "Where are your products made?",
    answer: "We partner with ethical factories in Portugal, Japan, and Los Angeles. We visit our production partners quarterly to ensure fair labor practices and premium quality control."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-20">
      <div className="pt-24 pb-12 px-6 border-b border-black">
        <h1 className="text-4xl md:text-6xl font-medium tracking-tight">Frequently Asked<br/><span className="font-serif italic text-gray-400">Questions</span></h1>
      </div>

      <div className="max-w-3xl mx-auto mt-12 px-6">
        {FAQS.map((faq, index) => (
          <div key={index} className="border-b border-black last:border-none">
            <button 
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center py-8 text-left group"
            >
              <span className="text-lg md:text-xl font-medium pr-8">{faq.question}</span>
              <div className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-45' : 'rotate-0'}`}>
                <Plus className="w-6 h-6" />
              </div>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === index ? 'max-h-96 opacity-100 mb-8' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-2xl">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 text-center px-6">
        <p className="text-sm text-gray-500 mb-4">Still have questions?</p>
        <button className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:opacity-80 transition-opacity">
            Contact Support
        </button>
      </div>
    </div>
  );
};