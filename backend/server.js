const express = require('express');
const cors = require('cors');
const { db, init } = require('./db');

const app = express();
init();

app.use(cors());
app.use(express.json());

// Basic validation helper
function validateEmployee(payload) {
  const { name, email, position } = payload;
  if (!name || !email || !position) return false;
  // Basic email regex (simple)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return false;
  return true;
}

// GET all employees
app.get('/api/employees', (req, res) => {
  const q = `SELECT * FROM employees ORDER BY id DESC`;
  db.all(q, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET single employee
app.get('/api/employees/:id', (req, res) => {
  const q = `SELECT * FROM employees WHERE id = ?`;
  db.get(q, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Employee not found' });
    res.json(row);
  });
});

// CREATE employee
app.post('/api/employees', (req, res) => {
  const { name, email, position } = req.body;
  if (!validateEmployee(req.body)) {
    return res.status(400).json({ error: 'Invalid employee data' });
  }

  const q = `INSERT INTO employees (name, email, position) VALUES (?, ?, ?)`;
  db.run(q, [name, email, position], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      return res.status(500).json({ error: err.message });
    }
    const createdId = this.lastID;
    db.get(`SELECT * FROM employees WHERE id = ?`, [createdId], (err2, row) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.status(201).json(row);
    });
  });
});

// UPDATE employee
app.put('/api/employees/:id', (req, res) => {
  const { name, email, position } = req.body;
  if (!validateEmployee(req.body)) {
    return res.status(400).json({ error: 'Invalid employee data' });
  }

  const q = `UPDATE employees SET name = ?, email = ?, position = ? WHERE id = ?`;
  db.run(q, [name, email, position, req.params.id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Employee not found' });
    db.get(`SELECT * FROM employees WHERE id = ?`, [req.params.id], (err2, row) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json(row);
    });
  });
});

// DELETE employee
app.delete('/api/employees/:id', (req, res) => {
  const q = `DELETE FROM employees WHERE id = ?`;
  db.run(q, [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json({ success: true });
  });
});

// health
app.get('/', (req, res) => res.send('Employee API is running'));

// Export app for testing and start server if run directly
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
