import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { env } from './env.js';

let dbInstance = null;

function ensureColumns(db) {
  const columns = db.prepare('PRAGMA table_info(bookings)').all().map((c) => c.name);
  if (!columns.includes('sheet_synced')) {
    db.exec('ALTER TABLE bookings ADD COLUMN sheet_synced INTEGER NOT NULL DEFAULT 0;');
  }
  if (!columns.includes('sheet_synced_at')) {
    db.exec("ALTER TABLE bookings ADD COLUMN sheet_synced_at TEXT DEFAULT '';");
  }
}

export function getDatabase() {
  if (dbInstance) {
    return dbInstance;
  }

  const dbDir = path.dirname(env.dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const db = new DatabaseSync(env.dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      booking_type TEXT NOT NULL DEFAULT 'date_reservation',
      client_name TEXT NOT NULL,
      partner_name TEXT DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      purpose TEXT NOT NULL,
      selected_package TEXT DEFAULT '',
      event_location TEXT DEFAULT '',
      start_date TEXT NOT NULL,
      end_date TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      sheet_synced INTEGER NOT NULL DEFAULT 0,
      sheet_synced_at TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_bookings_reference ON bookings(reference_code);
  `);

  ensureColumns(db);

  dbInstance = db;
  return dbInstance;
}
