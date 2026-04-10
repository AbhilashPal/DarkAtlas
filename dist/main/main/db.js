"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDb = getDb;
exports.logChecklist = logChecklist;
exports.logStatus = logStatus;
exports.logGridVisit = logGridVisit;
exports.getStats = getStats;
exports.getDailyTimeline = getDailyTimeline;
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
let db;
function getDb() {
    if (db)
        return db;
    const dbPath = path_1.default.join(electron_1.app.getPath('userData'), 'spacesuit-logs.db');
    db = new better_sqlite3_1.default(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    migrate(db);
    return db;
}
function migrate(db) {
    // ── checklist_snapshots ───────────────────────────────────────────────────
    // One row per "session" of a checklist card — logged when any item changes
    db.exec(`
    CREATE TABLE IF NOT EXISTS checklist_snapshots (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,          -- epoch ms
      date        TEXT    NOT NULL,          -- YYYY-MM-DD (local)
      card_id     TEXT    NOT NULL,
      card_title  TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL,
      total_items INTEGER NOT NULL,
      done_items  INTEGER NOT NULL,
      pct         REAL    NOT NULL,
      completed   INTEGER NOT NULL DEFAULT 0  -- 1 if pct == 100
    );
    CREATE INDEX IF NOT EXISTS idx_cs_date     ON checklist_snapshots(date);
    CREATE INDEX IF NOT EXISTS idx_cs_card     ON checklist_snapshots(card_id);
    CREATE INDEX IF NOT EXISTS idx_cs_grid     ON checklist_snapshots(grid_id);
  `);
    // ── status_snapshots ──────────────────────────────────────────────────────
    // One row per status card save, stores the dot values as JSON
    db.exec(`
    CREATE TABLE IF NOT EXISTS status_snapshots (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,
      date        TEXT    NOT NULL,
      card_id     TEXT    NOT NULL,
      card_title  TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL,
      items_json  TEXT    NOT NULL            -- JSON array of {label,value}
    );
    CREATE INDEX IF NOT EXISTS idx_ss_date ON status_snapshots(date);
    CREATE INDEX IF NOT EXISTS idx_ss_card ON status_snapshots(card_id);
  `);
    // ── grid_visits ───────────────────────────────────────────────────────────
    // Logged when the active grid changes
    db.exec(`
    CREATE TABLE IF NOT EXISTS grid_visits (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,
      date        TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_gv_date ON grid_visits(date);
    CREATE INDEX IF NOT EXISTS idx_gv_grid ON grid_visits(grid_id, date);
  `);
    // ── daily_summary (materialised nightly) ─────────────────────────────────
    db.exec(`
    CREATE TABLE IF NOT EXISTS daily_summary (
      date               TEXT PRIMARY KEY,
      morning_pct        REAL,
      night_pct          REAL,
      habits_pct         REAL,
      food_pct           REAL,
      grid_visits_json   TEXT,
      body_score         TEXT,
      mind_score         TEXT,
      focus_score        TEXT,
      energy_score       TEXT
    );
  `);
}
function logChecklist(p) {
    const pct = p.total_items > 0 ? (p.done_items / p.total_items) * 100 : 0;
    const completed = pct >= 100 ? 1 : 0;
    const now = Date.now();
    const db = getDb();
    // Upsert: only keep the latest snapshot per card per day
    const existing = db.prepare('SELECT id FROM checklist_snapshots WHERE card_id = ? AND date = ?').get(p.card_id, p.date);
    if (existing) {
        db.prepare(`
      UPDATE checklist_snapshots
      SET logged_at=?, total_items=?, done_items=?, pct=?, completed=?,
          card_title=?, grid_name=?
      WHERE id=?
    `).run(now, p.total_items, p.done_items, pct, completed, p.card_title, p.grid_name, existing.id);
    }
    else {
        db.prepare(`
      INSERT INTO checklist_snapshots
        (logged_at,date,card_id,card_title,grid_id,grid_name,total_items,done_items,pct,completed)
      VALUES (?,?,?,?,?,?,?,?,?,?)
    `).run(now, p.date, p.card_id, p.card_title, p.grid_id, p.grid_name, p.total_items, p.done_items, pct, completed);
    }
}
function logStatus(p) {
    const db = getDb();
    const now = Date.now();
    const json = JSON.stringify(p.items);
    const existing = db.prepare('SELECT id FROM status_snapshots WHERE card_id = ? AND date = ?').get(p.card_id, p.date);
    if (existing) {
        db.prepare('UPDATE status_snapshots SET logged_at=?, items_json=? WHERE id=?')
            .run(now, json, existing.id);
    }
    else {
        db.prepare(`
      INSERT INTO status_snapshots
        (logged_at,date,card_id,card_title,grid_id,grid_name,items_json)
      VALUES (?,?,?,?,?,?,?)
    `).run(now, p.date, p.card_id, p.card_title, p.grid_id, p.grid_name, json);
    }
}
function logGridVisit(grid_id, grid_name) {
    const db = getDb();
    const now = Date.now();
    const date = new Date().toISOString().slice(0, 10);
    db.prepare('INSERT INTO grid_visits (logged_at,date,grid_id,grid_name) VALUES (?,?,?,?)').run(now, date, grid_id, grid_name);
}
// ─── Analytics queries ────────────────────────────────────────────────────────
function getStats(days = 30) {
    const db = getDb();
    const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
    // Checklist completion per card per day
    const checklistRows = db.prepare(`
    SELECT date, card_title, grid_name, done_items, total_items, pct, completed
    FROM checklist_snapshots
    WHERE date >= ?
    ORDER BY date DESC
  `).all(since);
    // Status snapshots
    const statusRows = db.prepare(`
    SELECT date, card_title, items_json
    FROM status_snapshots
    WHERE date >= ?
    ORDER BY date DESC
  `).all(since);
    // Grid visits per day per grid
    const visitRows = db.prepare(`
    SELECT date, grid_name, COUNT(*) as visits
    FROM grid_visits
    WHERE date >= ?
    GROUP BY date, grid_id
    ORDER BY date DESC
  `).all(since);
    // Streak per checklist card: count consecutive days completed
    const streakRows = db.prepare(`
    SELECT card_title, card_id,
           SUM(completed) as total_completed,
           COUNT(*) as total_days,
           ROUND(AVG(pct),1) as avg_pct
    FROM checklist_snapshots
    WHERE date >= ?
    GROUP BY card_id
    ORDER BY total_completed DESC
  `).all(since);
    return { checklistRows, statusRows, visitRows, streakRows, since, days };
}
function getDailyTimeline(days = 60) {
    const db = getDb();
    const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
    // One row per date with aggregated stats
    const rows = db.prepare(`
    SELECT
      cs.date,
      GROUP_CONCAT(cs.card_title || ':' || ROUND(cs.pct), '|') as cards,
      (SELECT items_json FROM status_snapshots ss
       WHERE ss.date = cs.date ORDER BY ss.logged_at DESC LIMIT 1) as last_status
    FROM checklist_snapshots cs
    WHERE cs.date >= ?
    GROUP BY cs.date
    ORDER BY cs.date DESC
  `).all(since);
    return rows;
}
