import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, User, ArrowRight, Calendar } from 'lucide-react';
import { blogs } from '../../data/blogs';
import SafeImage from '../Common/SafeImage';

export default function LatestArticles() {
  return (
    <section className="py-8 bg-gray-50 my-6 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-gray-900">
            Useful Articles & Tech Guides
          </h2>
          <Link
            to="/blog"
            className="text-xs font-bold text-gray-600 hover:text-purple-600 bg-white border border-gray-200 px-3 py-1.5 rounded-full transition flex items-center gap-1"
          >
            All Articles <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl hover:border-purple-200 transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative overflow-hidden h-44">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-purple-600 text-white font-black text-center px-2 py-1 rounded-lg text-xs leading-none shadow-md">
                    <span>{article.date}</span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {article.category}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition line-clamp-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium line-clamp-2 mt-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-semibold">
                <span className="flex items-center gap-1">
                  <User size={12} /> {article.author}
                </span>
                <span className="flex items-center gap-1 text-purple-600 font-bold group-hover:translate-x-0.5 transition">
                  Continue Reading <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
