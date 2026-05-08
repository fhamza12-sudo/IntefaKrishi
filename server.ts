import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize SQLite
  const db = new Database('intefa.db');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT,
      points INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS scanned_qrs (
      qr_id TEXT PRIMARY KEY,
      batch_number TEXT,
      scanned_by TEXT,
      points INTEGER,
      scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS market_prices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      crop TEXT,
      price TEXT,
      unit TEXT,
      trend TEXT,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed market prices if empty
  const pricesCount = db.prepare('SELECT COUNT(*) as count FROM market_prices').get() as { count: number };
  if (pricesCount.count === 0) {
    const insertPrice = db.prepare('INSERT INTO market_prices (crop, price, unit, trend) VALUES (?, ?, ?, ?)');
    insertPrice.run("ধান (Rice)", "১২৫০", "মণ", "up");
    insertPrice.run("আলু (Potato)", "৮৫০", "মণ", "stable");
    insertPrice.run("আম (Mango)", "৩২০০", "মণ", "down");
  }

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/market-prices', (req, res) => {
    const prices = db.prepare('SELECT * FROM market_prices ORDER BY updatedAt DESC').all();
    res.json(prices);
  });

  app.post('/api/auth/sync', (req, res) => {
    const { id, email } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!user) {
      db.prepare('INSERT INTO users (id, email) VALUES (?, ?)').run(id, email);
    }
    res.json({ status: 'success' });
  });

  app.get('/api/users/:id', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    res.json(user || null);
  });

  app.post('/api/scan', (req, res) => {
    const { qrId, batchNumber, userId, points } = req.body;
    
    try {
      const existing = db.prepare('SELECT * FROM scanned_qrs WHERE qr_id = ?').get(qrId);
      if (existing) {
        return res.status(400).json({ error: 'Duplicate QR' });
      }

      db.transaction(() => {
        db.prepare('INSERT INTO scanned_qrs (qr_id, batch_number, scanned_by, points) VALUES (?, ?, ?, ?)').run(qrId, batchNumber, userId, points);
        db.prepare('UPDATE users SET points = points + ? WHERE id = ?').run(points, userId);
      })();

      res.json({ success: true, points });
    } catch (err) {
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
