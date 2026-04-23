'use client';

import { useState } from 'react';
import StarRating from './StarRating';
import { type Review } from '@/lib/db';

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

export default function ReviewForm({ onReviewAdded }: ReviewFormProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function set(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.rating === 0) {
      setError('Please select a star rating.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Something went wrong');
      }
      const created: Review = await res.json();
      onReviewAdded(created);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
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
        disabled={submitting}
        className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-2 px-6 rounded-lg transition-colors self-start"
      >
        {submitting ? 'Submitting…' : 'Submit Review'}
      </button>
    </form>
  );
}
