'use client';

import React from 'react';
import { Review } from '@/types';
import RatingStars from './RatingStars';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{review.userName}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <RatingStars rating={review.rating} size="sm" />
            {review.isVerifiedBuyer && (
              <span className="text-xs text-gray-500 font-medium">Verified Purchase</span>
            )}
          </div>
        </div>
      </div>
      <p className="text-gray-700 text-sm leading-relaxed mt-3">{review.comment}</p>
      
      {/* Helpful action */}
      <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-4">
        <span className="text-xs text-gray-500">Was this helpful?</span>
        <button className="text-xs font-medium text-gray-600 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
          Yes
        </button>
        <button className="text-xs font-medium text-gray-600 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
          No
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;