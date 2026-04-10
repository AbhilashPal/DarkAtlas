"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const db_1 = require("./db");
let citiesCache = null;
function loadCities() {
    if (citiesCache)
        return citiesCache;
    try {
        const csvPath = path_1.default.join(electron_1.app.getAppPath(), 'src/cities.csv');
        const lines = fs_1.default.readFileSync(csvPath, 'utf-8').split('\n').slice(1); // skip header
        citiesCache = lines
            .map(line => {
            const m = line.match(/"([^"]*)"/g);
            if (!m || m.length < 4)
                return null;
            const [city, cityAscii, lat, lon, country] = m.map(s => s.slice(1, -1));
            const la = parseFloat(lat), lo = parseFloat(lon);
            if (isNaN(la) || isNaN(lo))
                return null;
            return { city, cityAscii, lat: la, lon: lo, country };
        })
            .filter(Boolean);
        return citiesCache;
    }
    catch (e) {
        console.error('Failed to load cities.csv:', e);
        return (citiesCache = []);
    }
}
function searchCity(query) {
    const cities = loadCities();
    const q = query.toLowerCase().trim();
    // Priority: exact ascii match > exact city match > prefix > substring
    const score = (c) => {
        const a = c.cityAscii.toLowerCase(), b = c.city.toLowerCase();
        if (a === q || b === q)
            return 4;
        if (a.startsWith(q) || b.startsWith(q))
            return 3;
        if (a.includes(q) || b.includes(q))
            return 2;
        return 0;
    };
    let best = null, bestScore = 0, bestPop = -1;
    for (const c of cities) {
        const s = score(c);
        if (s === 0)
            continue;
        // Among same score, pick by population (stored as string, use position in file as proxy)
        if (s > bestScore) {
            best = c;
            bestScore = s;
            bestPop = -1;
        }
        else if (s === bestScore) {
            best = c;
        } // first match wins for same score tier
        if (bestScore === 4)
            break; // exact match found, stop early
    }
    return best;
}
const isDev = process.env.NODE_ENV === 'development' || !electron_1.app.isPackaged;
let mainWindow = null;
function createWindow() {
    mainWindow = new electron_1.BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 900,
        minHeight: 600,
        titleBarStyle: 'hiddenInset',
        vibrancy: 'under-window',
        visualEffectState: 'active',
        trafficLightPosition: { x: 16, y: 20 },
        backgroundColor: '#00000000',
        webPreferences: {
            preload: path_1.default.join(__dirname, '../main/preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            webviewTag: true,
        },
        show: false,
    });
    if (isDev) {
        mainWindow.loadURL('http://localhost:5173');
        // mainWindow.webContents.openDevTools({ mode: 'detach' })
    }
    else {
        mainWindow.loadFile(path_1.default.join(__dirname, '../renderer/index.html'));
    }
    mainWindow.once('ready-to-show', () => {
        mainWindow?.show();
        // Initialise DB on startup
        try {
            (0, db_1.getDb)();
        }
        catch (e) {
            console.error('DB init error', e);
        }
    });
    mainWindow.on('closed', () => { mainWindow = null; });
}
electron_1.app.whenReady().then(() => {
    createWindow();
    electron_1.app.on('activate', () => {
        if (electron_1.BrowserWindow.getAllWindows().length === 0)
            createWindow();
    });
});
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin')
        electron_1.app.quit();
});
// ── Anthropic ────────────────────────────────────────────────────────────────
electron_1.ipcMain.handle('anthropic:chat', async (_event, { apiKey, messages, model, system }) => {
    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({ model: model || 'claude-opus-4-5', max_tokens: 4096, system, messages }),
        });
        if (!response.ok) {
            const err = await response.json();
            return { error: err.error?.message || 'API error' };
        }
        const data = await response.json();
        return { content: data.content?.[0]?.text || '' };
    }
    catch (err) {
        return { error: err.message };
    }
});
// ── OpenAI ───────────────────────────────────────────────────────────────────
electron_1.ipcMain.handle('openai:chat', async (_event, { apiKey, messages, model, system }) => {
    try {
        const msgs = system ? [{ role: 'system', content: system }, ...messages] : messages;
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
            body: JSON.stringify({ model: model || 'gpt-4o', messages: msgs, max_tokens: 4096 }),
        });
        if (!response.ok) {
            const err = await response.json();
            return { error: err.error?.message || 'OpenAI API error' };
        }
        const data = await response.json();
        return { content: data.choices?.[0]?.message?.content || '' };
    }
    catch (err) {
        return { error: err.message };
    }
});
// ── JSON store ───────────────────────────────────────────────────────────────
const storePath = path_1.default.join(electron_1.app.getPath('userData'), 'spacesuit-data.json');
electron_1.ipcMain.handle('store:get', () => {
    try {
        if (fs_1.default.existsSync(storePath))
            return JSON.parse(fs_1.default.readFileSync(storePath, 'utf-8'));
    }
    catch { }
    return null;
});
electron_1.ipcMain.handle('store:set', (_event, data) => {
    try {
        fs_1.default.writeFileSync(storePath, JSON.stringify(data, null, 2));
        return true;
    }
    catch {
        return false;
    }
});
electron_1.ipcMain.handle('shell:openExternal', (_event, url) => {
    electron_1.shell.openExternal(url);
});
// ── Weather IPC (fetches from main process to avoid renderer CORS) ───────────
electron_1.ipcMain.handle('weather:getLocation', async () => {
    try {
        const r = await fetch('https://ipapi.co/json/', {
            headers: { 'User-Agent': 'Mozilla/5.0' },
        });
        const d = await r.json();
        if (d.latitude && d.longitude) {
            return { lat: d.latitude, lon: d.longitude, city: d.city || 'Unknown' };
        }
        return null;
    }
    catch {
        return null;
    }
});
electron_1.ipcMain.handle('weather:getForecast', async (_event, { lat, lon }) => {
    // Fetch Mon–Sun of the current week
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 1=Mon, …, 6=Sat
    const diffToMon = day === 0 ? -6 : 1 - day;
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMon);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const monStr = monday.toISOString().split('T')[0];
    const sunStr = sunday.toISOString().split('T')[0];
    const url = `https://api.brightsky.dev/weather?lat=${lat}&lon=${lon}&date=${monStr}&last_date=${sunStr}`;
    const res = await fetch(url);
    if (!res.ok)
        throw new Error(`Bright Sky error: ${res.status}`);
    return res.json();
});
electron_1.ipcMain.handle('weather:geocode', (_event, { query }) => {
    const result = searchCity(query);
    if (!result)
        return null;
    return { lat: result.lat, lon: result.lon, city: result.city };
});
// ── SQLite log IPC ───────────────────────────────────────────────────────────
electron_1.ipcMain.handle('db:logChecklist', (_event, params) => {
    try {
        (0, db_1.logChecklist)(params);
        return { ok: true };
    }
    catch (e) {
        return { error: e.message };
    }
});
electron_1.ipcMain.handle('db:logStatus', (_event, params) => {
    try {
        (0, db_1.logStatus)(params);
        return { ok: true };
    }
    catch (e) {
        return { error: e.message };
    }
});
electron_1.ipcMain.handle('db:logGridVisit', (_event, { grid_id, grid_name }) => {
    try {
        (0, db_1.logGridVisit)(grid_id, grid_name);
        return { ok: true };
    }
    catch (e) {
        return { error: e.message };
    }
});
electron_1.ipcMain.handle('db:getStats', (_event, { days } = { days: 30 }) => {
    try {
        return { ok: true, data: (0, db_1.getStats)(days) };
    }
    catch (e) {
        return { error: e.message };
    }
});
electron_1.ipcMain.handle('db:getDailyTimeline', (_event, { days } = { days: 60 }) => {
    try {
        return { ok: true, data: (0, db_1.getDailyTimeline)(days) };
    }
    catch (e) {
        return { error: e.message };
    }
});
