import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';
import { User, Calendar, ArrowRight } from 'lucide-react';

import SafeImage from '../../components/Common/SafeImage';

export default function BlogPage() {
  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-8 md:p-12 rounded-3xl mb-8 shadow-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Electronics Insights</span>
          <h1 className="text-3xl font-heading font-black mt-1">Useful Articles & Tech Guides</h1>
          <p className="text-xs text-purple-200 mt-2 max-w-xl">
            In-depth hardware reviews, buyer buying advice, smart home setups, and comparisons from our electronics specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl hover:border-purple-200 transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute bottom-3 left-3 bg-purple-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                    {article.category}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-base font-bold text-gray-900 group-hover:text-purple-600 transition line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-xs text-gray-600 font-medium mt-2 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-semibold">
                <span className="flex items-center gap-1"><User size={13} /> {article.author}</span>
                <span className="text-purple-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition">
                  Read Article <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
