import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-purple-500/20">
        
        {/* Background glow circle */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl text-center lg:text-left">
          <span className="bg-white/10 text-purple-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-xs border border-white/10 inline-block mb-3">
            Stay Connected
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white">
            Join Our Mailing List
          </h2>
          <p className="text-xs sm:text-sm text-purple-100 font-medium mt-2">
            Receive any latest updates, exclusive promo codes, product launch invitations, and tech deals directly in your inbox.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-md">
          {subscribed ? (
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center gap-3 text-white text-xs font-bold animate-in fade-in">
              <CheckCircle2 size={24} className="text-emerald-400 shrink-0" />
              <span>Thank you for subscribing! Check your email for a $20 welcome discount code.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2">
              <div className="relative w-full">
                <input
                  type="email"
                  placeholder="Your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-4 pr-10 py-3.5 rounded-2xl bg-white text-gray-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-purple-300 placeholder:text-gray-400"
                  required
                />
                <Mail size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-gray-900 font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-2xl transition shadow-lg shrink-0 cursor-pointer"
              >
                Sign Up
              </button>
            </form>
          )}

          <div className="flex items-center justify-center lg:justify-start gap-1.5 mt-3 text-[10px] text-purple-200">
            <ShieldCheck size={12} />
            <span>We respect your privacy. Unsubscribe at any time.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
