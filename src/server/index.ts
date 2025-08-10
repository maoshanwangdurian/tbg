import express from 'express';
import sqlite3 from 'sqlite3';
import bodyParser from 'body-parser';
import path from 'path';
import { open } from 'sqlite';
import bcrypt from 'bcrypt';

const app = express();
const port = 3001; // Choose a port for your backend

app.use(bodyParser.json());

// Open the SQLite database
const dbFile = path.join(__dirname, 'database.sqlite');
let db: any;

async function initializeDatabase() {
  db = await open({
    filename: dbFile,
    driver: sqlite3.Database
  });

  // Create the players table if it doesn't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      avatar TEXT
    );
  `);

  // Create the users table if it doesn't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL
    );
  `);
}

initializeDatabase().catch((err) => {
    if (err) {
      console.error('Error initializing database:', err);
    }
});

app.get('/api/players', async (req, res) => {
  try {
    const players = await db.all('SELECT * FROM players');
    res.json(players);
  } catch (err) {
    console.error('Error fetching players:', err);
    res.status(500).json({ error: 'Error fetching players' });
  }
});

app.post('/api/signup', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    const existingUser = await db.get('SELECT * FROM users WHERE username = ?', username);
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    await db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', username, password_hash);
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    console.error('Error signing up user:', err);
    res.status(500).json({ error: 'Error signing up user' });
  }
});

app.post('/api/signin', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await db.get('SELECT * FROM users WHERE username = ?', username);
    if (user && await bcrypt.compare(password, user.password_hash)) {
      const { password_hash, ...userInfo } = user; // Exclude password hash from response
      res.json({ message: 'Sign-in successful', user: userInfo });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (err) {
    console.error('Error signing in user:', err);
    res.status(500).json({ error: 'Error signing in user' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});