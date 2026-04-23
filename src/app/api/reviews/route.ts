import { NextResponse } from 'next/server';
import { getDb, type NewReview } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const reviews = db.prepare(`
      SELECT * FROM reviews ORDER BY created_at DESC
    `).all();
    return NextResponse.json(reviews);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body: NewReview = await request.json();

    const { pie_name, shop, location, rating, review, reviewer_name } = body;

    if (!pie_name?.trim() || !shop?.trim() || !review?.trim() || !reviewer_name?.trim()) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
    }

    const db = getDb();
    const result = db.prepare(`
      INSERT INTO reviews (pie_name, shop, location, rating, review, reviewer_name)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      pie_name.trim(),
      shop.trim(),
      location?.trim() || null,
      rating,
      review.trim(),
      reviewer_name.trim()
    );

    const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to save review' }, { status: 500 });
  }
}
