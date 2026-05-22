const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = process.env.PORT || 3010;
const dbPath = path.join(__dirname, 'travel.db');
const initSqlPath = path.join(__dirname, 'travel_database.sql');

function initializeDatabase() {
  const initScript = fs.readFileSync(initSqlPath, 'utf8');
  const db = new sqlite3.Database(dbPath);
  db.serialize(() => {
    db.exec(initScript, (err) => {
      if (err) {
        console.error('Failed to initialize database:', err.message);
      } else {
        console.log('Database initialized from travel_database.sql');
      }
    });
  });
  return db;
}

if (!fs.existsSync(dbPath)) {
  console.log('Creating database file:', dbPath);
  initializeDatabase();
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Could not open database:', err.message);
    process.exit(1);
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/destinations', (req, res) => {
  const search = req.query.q ? req.query.q.trim() : '';
  let sql = `SELECT destination_id AS id, name, country, region, description, average_cost, best_season
             FROM destinations`;
  const params = [];

  if (search) {
    sql += ` WHERE name LIKE ? OR country LIKE ? OR region LIKE ? OR description LIKE ?`;
    const like = `%${search}%`;
    params.push(like, like, like, like);
  }

  sql += ` ORDER BY destination_id`;
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/destinations/:id', (req, res) => {
  const destId = Number(req.params.id);
  if (!destId) return res.status(400).json({ error: 'Invalid destination ID' });

  const destinationSql = `SELECT destination_id AS id, name, country, region, description, average_cost, best_season
                          FROM destinations WHERE destination_id = ?`;

  db.get(destinationSql, [destId], (err, destination) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    res.json({ ...destination, hotels: [], tours: [] });
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
