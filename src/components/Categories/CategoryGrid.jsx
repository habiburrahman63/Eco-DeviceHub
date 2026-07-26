import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { ArrowRight } from 'lucide-react';
import SafeImage from '../Common/SafeImage';

export default function CategoryGrid() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-gray-900">
            Popular Electronics Categories
          </h2>
          <Link to="/shop" className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1">
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col items-center text-center hover:border-purple-300 hover:shadow-lg transition group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center p-2 mb-2 group-hover:scale-110 transition duration-300">
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xs font-bold text-gray-900 group-hover:text-purple-600 transition line-clamp-1">
                {cat.name}
              </h3>
              <span className="text-[10px] text-gray-400 font-semibold mt-0.5">
                {cat.count} Products
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
