import React from 'react';
import { brands } from '../../data/brands';

export default function BrandMarquee() {
  // Duplicate array for infinite seamless looping
  const marqueeBrands = [...brands, ...brands];

  return (
    <div className="py-6 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 sm:gap-16">
            {marqueeBrands.map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition grayscale hover:grayscale-0 cursor-pointer group"
              >
                <span className="font-heading text-lg sm:text-xl font-extrabold text-gray-800 group-hover:text-purple-600 transition tracking-tight">
                  {brand.logoText}
                </span>
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider group-hover:text-purple-500">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
