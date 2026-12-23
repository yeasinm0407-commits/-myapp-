require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

if (process.env.MONGO_URI && !process.env.MONGO_URI.includes('আপনার_')) {
  connectDB();
}

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/roster', require('./routes/rosterRoutes'));
app.use('/api/comments', require('./routes/commentRoutes'));

app.get('/api/status', (req, res) => {
  res.json({ status: 'OK', message: 'Room Duty Roster API চালু আছে!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
