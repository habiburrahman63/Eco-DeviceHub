import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5.0, reviewsCount, showScore = true, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  return (
    <div className="flex items-center gap-1.5 text-amber-400">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            className={`${
              i < fullStars
                ? 'fill-amber-400 text-amber-400'
                : i === fullStars && hasHalf
                ? 'fill-amber-200 text-amber-400'
                : 'text-gray-300 fill-gray-200'
            }`}
          />
        ))}
      </div>
      {showScore && (
        <span className="text-xs font-semibold text-gray-700 ml-0.5">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewsCount !== undefined && (
        <span className="text-xs text-gray-400">
          ({reviewsCount})
        </span>
      )}
    </div>
  );
}
