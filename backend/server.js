const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'taskdb'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});

app.get('/tasks', (req, res) => {
  db.query('SELECT * FROM tasks', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  db.query('INSERT INTO tasks (title, completed) VALUES (?, 0)', [title], (err) => {
    if (err) throw err;
    res.send('Task added');
  });
});

app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
    if (err) throw err;
    res.send('Task deleted');
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));