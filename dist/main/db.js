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
exports.getLatestChecklistItems = getLatestChecklistItems;
const electron_1 = require("electron");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
let backend = null;
function localDateFromMs(ms) {
    const d = new Date(ms);
    const year = d.getFullYear();
    const month = `${d.getMonth() + 1}`.padStart(2, '0');
    const day = `${d.getDate()}`.padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function sinceDate(days) {
    return localDateFromMs(Date.now() - days * 86400000);
}
function round1(value) {
    return Math.round(value * 10) / 10;
}
function parseItemsJson(value) {
    if (!value)
        return null;
    try {
        return JSON.parse(value);
    }
    catch {
        return null;
    }
}
function createDefaultFile() {
    return {
        meta: {
            backend: 'json-fallback',
            version: 1,
        },
        checklist_snapshots: [],
        status_snapshots: [],
        grid_visits: [],
    };
}
function getFallbackPath() {
    return path_1.default.join(electron_1.app.getPath('userData'), 'spacesuit-logs.json');
}
function readFallbackFile() {
    const filePath = getFallbackPath();
    try {
        if (!fs_1.default.existsSync(filePath)) {
            const fresh = createDefaultFile();
            fs_1.default.writeFileSync(filePath, JSON.stringify(fresh, null, 2));
            return fresh;
        }
        const raw = fs_1.default.readFileSync(filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
            meta: {
                backend: 'json-fallback',
                version: 1,
            },
            checklist_snapshots: Array.isArray(parsed.checklist_snapshots) ? parsed.checklist_snapshots : [],
            status_snapshots: Array.isArray(parsed.status_snapshots) ? parsed.status_snapshots : [],
            grid_visits: Array.isArray(parsed.grid_visits) ? parsed.grid_visits : [],
        };
    }
    catch {
        return createDefaultFile();
    }
}
function writeFallbackFile(data) {
    fs_1.default.writeFileSync(getFallbackPath(), JSON.stringify(data, null, 2));
}
function createFallbackBackend() {
    const mutate = (fn) => {
        const data = readFallbackFile();
        fn(data);
        writeFallbackFile(data);
    };
    return {
        kind: 'json-fallback',
        init: () => readFallbackFile(),
        logChecklist: (p) => {
            const now = Date.now();
            const pct = p.total_items > 0 ? (p.done_items / p.total_items) * 100 : 0;
            const completed = pct >= 100 ? 1 : 0;
            const itemsJson = p.items ? JSON.stringify(p.items) : null;
            mutate((data) => {
                const existing = data.checklist_snapshots.find((row) => row.card_id === p.card_id && row.date === p.date);
                if (existing) {
                    existing.logged_at = now;
                    existing.card_title = p.card_title;
                    existing.grid_id = p.grid_id;
                    existing.grid_name = p.grid_name;
                    existing.total_items = p.total_items;
                    existing.done_items = p.done_items;
                    existing.pct = pct;
                    existing.completed = completed;
                    existing.items_json = itemsJson;
                    return;
                }
                data.checklist_snapshots.push({
                    id: (data.checklist_snapshots.at(-1)?.id ?? 0) + 1,
                    logged_at: now,
                    date: p.date,
                    card_id: p.card_id,
                    card_title: p.card_title,
                    grid_id: p.grid_id,
                    grid_name: p.grid_name,
                    total_items: p.total_items,
                    done_items: p.done_items,
                    pct,
                    completed,
                    items_json: itemsJson,
                });
            });
        },
        logStatus: (p) => {
            const now = Date.now();
            const itemsJson = JSON.stringify(p.items);
            mutate((data) => {
                const existing = data.status_snapshots.find((row) => row.card_id === p.card_id && row.date === p.date);
                if (existing) {
                    existing.logged_at = now;
                    existing.card_title = p.card_title;
                    existing.grid_id = p.grid_id;
                    existing.grid_name = p.grid_name;
                    existing.items_json = itemsJson;
                    return;
                }
                data.status_snapshots.push({
                    id: (data.status_snapshots.at(-1)?.id ?? 0) + 1,
                    logged_at: now,
                    date: p.date,
                    card_id: p.card_id,
                    card_title: p.card_title,
                    grid_id: p.grid_id,
                    grid_name: p.grid_name,
                    items_json: itemsJson,
                });
            });
        },
        logGridVisit: (grid_id, grid_name) => {
            const now = Date.now();
            mutate((data) => {
                data.grid_visits.push({
                    id: (data.grid_visits.at(-1)?.id ?? 0) + 1,
                    logged_at: now,
                    date: localDateFromMs(now),
                    grid_id,
                    grid_name,
                });
            });
        },
        getStats: (days = 30) => {
            const data = readFallbackFile();
            const since = sinceDate(days);
            const checklistRows = data.checklist_snapshots
                .filter((row) => row.date >= since)
                .sort((a, b) => b.date.localeCompare(a.date) || b.logged_at - a.logged_at)
                .map(({ date, card_title, grid_name, done_items, total_items, pct, completed }) => ({
                date, card_title, grid_name, done_items, total_items, pct, completed,
            }));
            const statusRows = data.status_snapshots
                .filter((row) => row.date >= since)
                .sort((a, b) => b.date.localeCompare(a.date) || b.logged_at - a.logged_at)
                .map(({ date, card_title, items_json }) => ({ date, card_title, items_json }));
            const visitsByDayGrid = new Map();
            for (const row of data.grid_visits) {
                if (row.date < since)
                    continue;
                const key = `${row.date}::${row.grid_id}`;
                const existing = visitsByDayGrid.get(key);
                if (existing)
                    existing.visits += 1;
                else
                    visitsByDayGrid.set(key, { date: row.date, grid_name: row.grid_name, visits: 1 });
            }
            const visitRows = Array.from(visitsByDayGrid.values())
                .sort((a, b) => b.date.localeCompare(a.date) || a.grid_name.localeCompare(b.grid_name));
            const checklistByCard = new Map();
            for (const row of data.checklist_snapshots) {
                if (row.date < since)
                    continue;
                const list = checklistByCard.get(row.card_id) ?? [];
                list.push(row);
                checklistByCard.set(row.card_id, list);
            }
            const streakRows = Array.from(checklistByCard.entries())
                .map(([card_id, rows]) => {
                const total_completed = rows.reduce((sum, row) => sum + row.completed, 0);
                const total_days = rows.length;
                const avg_pct = total_days ? round1(rows.reduce((sum, row) => sum + row.pct, 0) / total_days) : 0;
                return {
                    card_title: rows[0]?.card_title ?? 'Untitled',
                    card_id,
                    total_completed,
                    total_days,
                    avg_pct,
                };
            })
                .sort((a, b) => b.total_completed - a.total_completed || b.avg_pct - a.avg_pct);
            return { checklistRows, statusRows, visitRows, streakRows, since, days, backend: 'json-fallback' };
        },
        getDailyTimeline: (days = 60) => {
            const data = readFallbackFile();
            const since = sinceDate(days);
            const rowsByDate = new Map();
            for (const row of data.checklist_snapshots) {
                if (row.date < since)
                    continue;
                const list = rowsByDate.get(row.date) ?? [];
                list.push(row);
                rowsByDate.set(row.date, list);
            }
            return Array.from(rowsByDate.entries())
                .sort((a, b) => b[0].localeCompare(a[0]))
                .map(([date, rows]) => {
                const cards = rows
                    .sort((a, b) => a.card_title.localeCompare(b.card_title))
                    .map((row) => `${row.card_title}:${Math.round(row.pct)}`)
                    .join('|');
                const lastStatus = data.status_snapshots
                    .filter((row) => row.date === date)
                    .sort((a, b) => b.logged_at - a.logged_at)[0];
                return {
                    date,
                    cards,
                    last_status: lastStatus?.items_json ?? null,
                };
            });
        },
    };
}
function createSqliteBackend() {
    // Keep the native dependency lazy so the app can still boot when bindings
    // are missing in development. The JSON fallback preserves logs meanwhile.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const BetterSqlite3 = require('better-sqlite3');
    const dbPath = path_1.default.join(electron_1.app.getPath('userData'), 'spacesuit-logs.db');
    const db = new BetterSqlite3(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    db.exec(`
    CREATE TABLE IF NOT EXISTS checklist_snapshots (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,
      date        TEXT    NOT NULL,
      card_id     TEXT    NOT NULL,
      card_title  TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL,
      total_items INTEGER NOT NULL,
      done_items  INTEGER NOT NULL,
      pct         REAL    NOT NULL,
      completed   INTEGER NOT NULL DEFAULT 0,
      items_json  TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_cs_date ON checklist_snapshots(date);
    CREATE INDEX IF NOT EXISTS idx_cs_card ON checklist_snapshots(card_id);
    CREATE INDEX IF NOT EXISTS idx_cs_grid ON checklist_snapshots(grid_id);

    CREATE TABLE IF NOT EXISTS status_snapshots (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,
      date        TEXT    NOT NULL,
      card_id     TEXT    NOT NULL,
      card_title  TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL,
      items_json  TEXT    NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ss_date ON status_snapshots(date);
    CREATE INDEX IF NOT EXISTS idx_ss_card ON status_snapshots(card_id);

    CREATE TABLE IF NOT EXISTS grid_visits (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      logged_at   INTEGER NOT NULL,
      date        TEXT    NOT NULL,
      grid_id     TEXT    NOT NULL,
      grid_name   TEXT    NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_gv_date ON grid_visits(date);
    CREATE INDEX IF NOT EXISTS idx_gv_grid ON grid_visits(grid_id, date);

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
    try {
        db.exec('ALTER TABLE checklist_snapshots ADD COLUMN items_json TEXT');
    }
    catch { }
    return {
        kind: 'sqlite',
        init: () => db,
        logChecklist: (p) => {
            const pct = p.total_items > 0 ? (p.done_items / p.total_items) * 100 : 0;
            const completed = pct >= 100 ? 1 : 0;
            const now = Date.now();
            const itemsJson = p.items ? JSON.stringify(p.items) : null;
            const existing = db.prepare('SELECT id FROM checklist_snapshots WHERE card_id = ? AND date = ?').get(p.card_id, p.date);
            if (existing) {
                db.prepare(`
          UPDATE checklist_snapshots
          SET logged_at=?, total_items=?, done_items=?, pct=?, completed=?,
              card_title=?, grid_id=?, grid_name=?, items_json=?
          WHERE id=?
        `).run(now, p.total_items, p.done_items, pct, completed, p.card_title, p.grid_id, p.grid_name, itemsJson, existing.id);
                return;
            }
            db.prepare(`
        INSERT INTO checklist_snapshots
          (logged_at,date,card_id,card_title,grid_id,grid_name,total_items,done_items,pct,completed,items_json)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)
      `).run(now, p.date, p.card_id, p.card_title, p.grid_id, p.grid_name, p.total_items, p.done_items, pct, completed, itemsJson);
        },
        logStatus: (p) => {
            const now = Date.now();
            const itemsJson = JSON.stringify(p.items);
            const existing = db.prepare('SELECT id FROM status_snapshots WHERE card_id = ? AND date = ?').get(p.card_id, p.date);
            if (existing) {
                db.prepare(`
          UPDATE status_snapshots
          SET logged_at=?, card_title=?, grid_id=?, grid_name=?, items_json=?
          WHERE id=?
        `).run(now, p.card_title, p.grid_id, p.grid_name, itemsJson, existing.id);
                return;
            }
            db.prepare(`
        INSERT INTO status_snapshots
          (logged_at,date,card_id,card_title,grid_id,grid_name,items_json)
        VALUES (?,?,?,?,?,?,?)
      `).run(now, p.date, p.card_id, p.card_title, p.grid_id, p.grid_name, itemsJson);
        },
        logGridVisit: (grid_id, grid_name) => {
            const now = Date.now();
            db.prepare('INSERT INTO grid_visits (logged_at,date,grid_id,grid_name) VALUES (?,?,?,?)').run(now, localDateFromMs(now), grid_id, grid_name);
        },
        getStats: (days = 30) => {
            const since = sinceDate(days);
            const checklistRows = db.prepare(`
        SELECT date, card_title, grid_name, done_items, total_items, pct, completed
        FROM checklist_snapshots
        WHERE date >= ?
        ORDER BY date DESC, logged_at DESC
      `).all(since);
            const statusRows = db.prepare(`
        SELECT date, card_title, items_json
        FROM status_snapshots
        WHERE date >= ?
        ORDER BY date DESC, logged_at DESC
      `).all(since);
            const visitRows = db.prepare(`
        SELECT date, grid_name, COUNT(*) as visits
        FROM grid_visits
        WHERE date >= ?
        GROUP BY date, grid_id
        ORDER BY date DESC, grid_name ASC
      `).all(since);
            const streakRows = db.prepare(`
        SELECT card_title, card_id,
               SUM(completed) as total_completed,
               COUNT(*) as total_days,
               ROUND(AVG(pct), 1) as avg_pct
        FROM checklist_snapshots
        WHERE date >= ?
        GROUP BY card_id
        ORDER BY total_completed DESC, avg_pct DESC
      `).all(since);
            return { checklistRows, statusRows, visitRows, streakRows, since, days, backend: 'sqlite' };
        },
        getDailyTimeline: (days = 60) => {
            const since = sinceDate(days);
            return db.prepare(`
        SELECT
          cs.date,
          GROUP_CONCAT(cs.card_title || ':' || ROUND(cs.pct), '|') as cards,
          (
            SELECT items_json
            FROM status_snapshots ss
            WHERE ss.date = cs.date
            ORDER BY ss.logged_at DESC
            LIMIT 1
          ) as last_status
        FROM checklist_snapshots cs
        WHERE cs.date >= ?
        GROUP BY cs.date
        ORDER BY cs.date DESC
      `).all(since);
        },
    };
}
function getBackend() {
    if (backend)
        return backend;
    try {
        backend = createSqliteBackend();
    }
    catch (error) {
        console.warn('SQLite unavailable, falling back to JSON log store:', error);
        backend = createFallbackBackend();
    }
    return backend;
}
function getDb() {
    return getBackend().init();
}
function logChecklist(p) {
    getBackend().logChecklist(p);
}
function logStatus(p) {
    getBackend().logStatus(p);
}
function logGridVisit(grid_id, grid_name) {
    getBackend().logGridVisit(grid_id, grid_name);
}
function getStats(days = 30) {
    return getBackend().getStats(days);
}
function getDailyTimeline(days = 60) {
    return getBackend().getDailyTimeline(days);
}
function getLatestChecklistItems(card_id, date) {
    const stats = getStats(3650);
    const targetDate = date ?? localDateFromMs(Date.now());
    const source = stats.backend === 'json-fallback'
        ? readFallbackFile().checklist_snapshots
        : null;
    if (source) {
        const row = source
            .filter((item) => item.card_id === card_id && item.date === targetDate)
            .sort((a, b) => b.logged_at - a.logged_at)[0];
        return parseItemsJson(row?.items_json);
    }
    try {
        const db = getDb();
        const row = db.prepare(`
      SELECT items_json
      FROM checklist_snapshots
      WHERE card_id = ? AND date = ?
      ORDER BY logged_at DESC
      LIMIT 1
    `).get(card_id, targetDate);
        return parseItemsJson(row?.items_json);
    }
    catch {
        return null;
    }
}
