import { open, Database } from 'sqlite';
import sqlite3 from 'sqlite3';

let dbInstance: Database | null = null;

export async function initDb() {
  dbInstance = await open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });

  // Enable foreign keys
  await dbInstance.exec('PRAGMA foreign_keys = ON;');

  // Create Tickets table with constraints similar to PostgreSQL
  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'AVAILABLE', -- ENUM: AVAILABLE, LOCKED, SOLD, RELEASED, RESELLING
      locked_by TEXT,
      locked_at DATETIME,
      price REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS virtual_queue (
      user_id TEXT PRIMARY KEY,
      joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'WAITING' -- ENUM: WAITING, ALLOWED
    );
  `);

  // Creating Index (PostgreSQL best practice applied to SQLite)
  await dbInstance.exec(`
    CREATE INDEX IF NOT EXISTS idx_tickets_event_status ON tickets(event_id, status);
  `);

  // Seed data if empty
  const count = await dbInstance.get('SELECT COUNT(*) as count FROM tickets');
  if (count.count === 0) {
    const stmt = await dbInstance.prepare('INSERT INTO tickets (event_id, status, price) VALUES (?, ?, ?)');
    for (let i = 0; i < 100; i++) {
        await stmt.run('EVENT_1', 'AVAILABLE', 1500000);
    }
    await stmt.finalize();
  }

  console.log("Database initialized.");
}

export function getDb(): Database {
  if (!dbInstance) {
    throw new Error("Database not initialized");
  }
  return dbInstance;
}
