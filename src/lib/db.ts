import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'pies.db');

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.exec(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pie_name TEXT NOT NULL,
        shop TEXT NOT NULL,
        location TEXT,
        rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
        review TEXT NOT NULL,
        reviewer_name TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
  }
  return db;
}

export interface Review {
  id: number;
  pie_name: string;
  shop: string;
  location: string | null;
  rating: number;
  review: string;
  reviewer_name: string;
  created_at: string;
}

export interface NewReview {
  pie_name: string;
  shop: string;
  location?: string;
  rating: number;
  review: string;
  reviewer_name: string;
}
