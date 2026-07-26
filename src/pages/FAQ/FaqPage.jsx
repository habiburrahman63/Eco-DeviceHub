import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Are all products sold on DeviceHub 100% original & genuine?',
      a: 'Yes, absolutely. All hardware, flagship smartphones, laptops, and smart home appliances are sourced directly from authorized brand distributors and arrive with original factory seals.'
    },
    {
      q: 'What is the estimated delivery timeframe?',
      a: 'Orders placed before 3:00 PM EST ship same-day. Express Courier delivery typically takes 1 to 3 business days across the continental US.'
    },
    {
      q: 'How does the 2-Year Warranty work?',
      a: 'Every purchase includes a 2-year store hardware warranty in addition to standard manufacturer coverage. Should any defect occur, our technical team handles repairs or replacements.'
    },
    {
      q: 'Can I return a product if I change my mind?',
      a: 'Yes, we offer a 30-day return policy. Items must be in their original packaging with included accessories.'
    }
  ];

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 text-center">
          <HelpCircle size={40} className="mx-auto text-purple-600 mb-2" />
          <h1 className="text-3xl font-heading font-black text-gray-900">Frequently Asked Questions</h1>
          <p className="text-xs text-gray-500 mt-1">Everything you need to know about purchasing, shipping, and warranty claims.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left p-5 flex items-center justify-between text-xs font-bold text-gray-900 hover:text-purple-600 transition"
              >
                <span>{faq.q}</span>
                {openIndex === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-xs text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
