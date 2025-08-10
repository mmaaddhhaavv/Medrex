const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Example API route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// Hardcoded users for demo purposes
const users = [
  { username: 'doctor', password: 'doctor123', role: 'doctor' },
  { username: 'nurse', password: 'nurse123', role: 'nurse' },
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'reception', password: 'reception123', role: 'reception' },
  { username: 'labtech', password: 'labtech123', role: 'labtech' },
  { username: 'patient', password: 'patient123', role: 'patient' },
];

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, role: user.role });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));