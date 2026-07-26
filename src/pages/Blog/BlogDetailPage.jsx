import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';
import { User, Calendar, ArrowLeft, Share2 } from 'lucide-react';

import SafeImage from '../../components/Common/SafeImage';

export default function BlogDetailPage() {
  const { id } = useParams();
  const article = blogs.find(b => b.id.toString() === id.toString()) || blogs[0];

  return (
    <div className="py-8 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 hover:underline mb-6">
          <ArrowLeft size={14} /> Back to Articles
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-xs space-y-6">
          <div className="space-y-2">
            <span className="bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1 rounded-md border border-purple-200">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 mt-2">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-gray-400 font-medium pt-2 border-b border-gray-100 pb-4">
              <span className="flex items-center gap-1"><User size={13} /> By {article.author}</span>
              <span className="flex items-center gap-1"><Calendar size={13} /> {article.date}</span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-80">
            <SafeImage src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>

          <div className="text-sm text-gray-700 leading-relaxed space-y-4 font-medium">
            <p className="text-base font-semibold text-gray-900">{article.excerpt}</p>
            <p>{article.content}</p>
            <p>
              When evaluating modern electronics hardware, thermal efficiency, panel color accuracy (sRGB & DCI-P3 gamut coverage), tactile switch feedback, and power delivery standards (USB-PD 3.1) dictate day-to-day usability far beyond raw synthetic benchmarks.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-500">
            <span>Tags: #Electronics #Hardware #TechReview</span>
            <button className="flex items-center gap-1 text-purple-600 hover:underline">
              <Share2 size={14} /> Share Article
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
