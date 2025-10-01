// db.js
import Database from "better-sqlite3";

const isTest = process.env.NODE_ENV === "test";

// Use in-memory DB when testing
const db = new Database(isTest ? ":memory:" : "robot.db");

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS robot_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    x INTEGER,
    y INTEGER,
    facing TEXT,
    command TEXT,
    timestamp TEXT DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'now'))
  )
`);

export default db;
