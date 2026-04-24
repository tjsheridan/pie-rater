import { type Review } from '@/data/reviews';
import StarRating from './StarRating';

function formatDate(dateStr: string) {
  return new Date(dateStr + 'Z').toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-lg text-amber-900 leading-tight">{review.pie_name}</h3>
          <p className="text-sm text-gray-500">
            {review.shop}
            {review.location ? ` · ${review.location}` : ''}
          </p>
        </div>
        <StarRating value={review.rating} readonly />
      </div>
      <p className="text-gray-700 text-sm leading-relaxed">{review.review}</p>
      <div className="flex items-center justify-between mt-1 text-xs text-gray-400">
        <span className="font-medium">{review.reviewer_name}</span>
        <span>{formatDate(review.created_at)}</span>
      </div>
    </div>
  );
}
