'use client';

import { useState } from 'react';
import { type Review } from '@/data/reviews';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';

export default function ReviewList({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  function handleNewReview(review: Review) {
    setReviews((prev) => [review, ...prev]);
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="flex flex-col gap-8">
      <ReviewForm onReviewAdded={handleNewReview} />

      <div>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-bold text-amber-900">
            {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
          </h2>
          {avgRating && (
            <span className="text-sm text-gray-500">
              Average rating: <span className="text-amber-500 font-semibold">{avgRating} ★</span>
            </span>
          )}
        </div>

        {reviews.length === 0 ? (
          <p className="text-gray-400 text-sm">No reviews yet — be the first!</p>
        ) : (
          <div className="flex flex-col gap-4">
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
