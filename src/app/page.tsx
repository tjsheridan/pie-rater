import { getDb, type Review } from '@/lib/db';
import ReviewList from '@/components/ReviewList';

export const dynamic = 'force-dynamic';

export default function Home() {
  const db = getDb();
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY created_at DESC').all() as Review[];

  return (
    <main className="min-h-screen bg-amber-50/40">
      <header className="bg-white border-b border-amber-100 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-5 flex items-center gap-3">
          <span className="text-4xl" role="img" aria-label="pie">🥧</span>
          <div>
            <h1 className="text-2xl font-extrabold text-amber-900 leading-tight">Pie Rater</h1>
            <p className="text-sm text-gray-500">Australia&apos;s home of meat pie reviews</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <ReviewList initialReviews={reviews} />
      </div>
    </main>
  );
}
