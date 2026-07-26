import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="py-20 min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center bg-white p-10 rounded-3xl border border-gray-100 shadow-xs">
        <span className="text-6xl font-black text-purple-600 block mb-2">404</span>
        <h1 className="text-xl font-heading font-extrabold text-gray-900">Page Not Found</h1>
        <p className="text-xs text-gray-500 mt-2">The page you are looking for might have been moved, renamed, or is temporarily unavailable.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 bg-purple-600 text-white font-bold text-xs uppercase px-6 py-3 rounded-xl hover:bg-purple-700 transition">
          <Home size={14} /> Back To Home
        </Link>
      </div>
    </div>
  );
}
