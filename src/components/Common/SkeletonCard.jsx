import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-3 sm:p-4 animate-pulse flex flex-col gap-2.5">
      <div className="w-full aspect-square bg-gray-100 rounded-xl"></div>
      <div className="h-3 bg-gray-100 rounded w-1/3"></div>
      <div className="h-4 bg-gray-100 rounded w-3/4"></div>
      <div className="h-3 bg-gray-100 rounded w-1/2"></div>
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <div className="h-5 bg-gray-100 rounded w-1/4"></div>
        <div className="h-8 w-8 bg-gray-100 rounded-full"></div>
      </div>
    </div>
  );
}

export function SkeletonBanner() {
  return (
    <div className="w-full h-80 bg-gray-200 rounded-2xl animate-pulse"></div>
  );
}
