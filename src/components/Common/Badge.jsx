import React from 'react';

export default function Badge({ type = 'sale', text, className = '' }) {
  let badgeStyles = 'bg-purple-600 text-white';

  switch (type) {
    case 'hot':
      badgeStyles = 'bg-red-500 text-white';
      break;
    case 'new':
      badgeStyles = 'bg-emerald-500 text-white';
      break;
    case 'sale':
      badgeStyles = 'bg-purple-600 text-white';
      break;
    case 'discount':
      badgeStyles = 'bg-amber-500 text-white';
      break;
    case 'stock':
      badgeStyles = 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      break;
    case 'out':
      badgeStyles = 'bg-gray-100 text-gray-600 border border-gray-200';
      break;
    default:
      badgeStyles = 'bg-purple-600 text-white';
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${badgeStyles} ${className}`}>
      {text}
    </span>
  );
}
