const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { ensureSeedData } = require('./utils/seed');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    app: 'TripDiary API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/destinations', require('./routes/destinationRoutes'));
app.use('/api/trips', require('./routes/tripRoutes'));
app.use('/api/diary', require('./routes/diaryRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api', require('./routes/miscRoutes'));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  try {
    const seedResult = await ensureSeedData(false);
    if (seedResult.seeded) {
      console.log(`Initial seed complete: ${seedResult.count} destinations loaded.`);
    }
  } catch (err) {
    console.warn('Auto-seed warning:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`TripDiary server running on http://localhost:${PORT}`);
  });
};

startServer();
