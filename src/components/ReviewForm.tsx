'use client';

import { useState } from 'react';
import StarRating from './StarRating';
import { type Review } from '@/data/reviews';

interface ReviewFormProps {
  onReviewAdded: (review: Review) => void;
}

const EMPTY_FORM = {
  pie_name: '',
  shop: '',
  location: '',
  rating: 0,
  review: '',
  reviewer_name: '',
};

let nextId = 1000;

export default function ReviewForm({ onReviewAdded }: ReviewFormProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  function set(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.rating === 0) {
      setError('Please select a star rating.');
      return;
    }
    onReviewAdded({
      id: nextId++,
      pie_name: form.pie_name.trim(),
      shop: form.shop.trim(),
      location: form.location.trim() || null,
      rating: form.rating,
      review: form.review.trim(),
      reviewer_name: form.reviewer_name.trim(),
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
    });
    setForm(EMPTY_FORM);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col gap-4"
    >
      <h2 className="text-xl font-bold text-amber-900">Rate a Pie</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Pie name *</label>
          <input
            required
            type="text"
            placeholder="e.g. Chunky Beef &amp; Mushroom"
            value={form.pie_name}
            onChange={(e) => set('pie_name', e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Shop / Bakery *</label>
          <input
            required
            type="text"
            placeholder="e.g. Four'N Twenty"
            value={form.shop}
            onChange={(e) => set('shop', e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Location</label>
          <input
            type="text"
            placeholder="e.g. Sydney CBD"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Your name *</label>
          <input
            required
            type="text"
            placeholder="e.g. Bluey"
            value={form.reviewer_name}
            onChange={(e) => set('reviewer_name', e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Rating *</label>
        <StarRating value={form.rating} onChange={(v) => set('rating', v)} />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Review *</label>
        <textarea
          required
          rows={3}
          placeholder="What did you think? Pastry quality, filling, gravy ratio..."
          value={form.review}
          onChange={(e) => set('review', e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
        />
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors self-start"
      >
        Submit Review
      </button>
    </form>
  );
}
