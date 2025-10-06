// db.js - simple sqlite wrapper
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'employees.sqlite');

const db = new sqlite3.Database(DB_FILE);

function init() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      position TEXT NOT NULL
    );
  `;
  db.serialize(() => {
    db.run(createTable);
  });
}

module.exports = { db, init };
