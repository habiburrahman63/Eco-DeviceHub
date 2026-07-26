import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-heading font-black text-gray-900">Contact Our Support Team</h1>
          <p className="text-xs text-gray-500 mt-2">Have a question regarding an order, warranty service, or bulk enterprise quotation? We are here to assist.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 bg-purple-900 text-white p-8 rounded-3xl shadow-xl space-y-6">
            <h3 className="font-heading font-black text-xl">Get in Touch Directly</h3>
            <p className="text-xs text-purple-200">Visit our flagship San Diego showroom or contact our representatives.</p>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="text-amber-400 shrink-0 mt-0.5" size={18} />
                <div>
                  <span className="font-bold block">Headquarters:</span>
                  <span className="text-purple-200">1060 Cudahy Pl, San Diego, CA 92110</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-amber-400 shrink-0" size={18} />
                <div>
                  <span className="font-bold block">Phone Line:</span>
                  <span className="text-purple-200">(686) 492-1041</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-amber-400 shrink-0" size={18} />
                <div>
                  <span className="font-bold block">Email:</span>
                  <span className="text-purple-200">xtemos.mail@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-xs">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
                <h3 className="text-xl font-bold text-gray-900">Message Sent Successfully</h3>
                <p className="text-xs text-gray-500">A support agent will respond to your inquiry within 2 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Your Name *</label>
                    <input type="text" placeholder="John Doe" required className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-purple-600" />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Email Address *</label>
                    <input type="email" placeholder="john@example.com" required className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-purple-600" />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Subject</label>
                  <input type="text" placeholder="Order status / Warranty claim" className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-purple-600" />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Message Details *</label>
                  <textarea rows="4" placeholder="How can we help you?" required className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-purple-600" />
                </div>

                <button type="submit" className="bg-purple-600 text-white font-bold uppercase tracking-wider text-xs px-8 py-3.5 rounded-xl hover:bg-purple-700 transition flex items-center gap-2">
                  <Send size={14} /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
