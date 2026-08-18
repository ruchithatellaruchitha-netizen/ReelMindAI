import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import reelRoutes from './routes/reelRoutes.js';
import interactionRoutes from './routes/interactionRoutes.js';
import interestRoutes from './routes/interestRoutes.js';
import recommendationRoutes from './routes/recommendationRoutes.js';
import demoRoutes from './routes/demoRoutes.js';
import { isFirebaseInitialized } from './config/firebaseAdmin.js';

dotenv.config();

const app = express();
let PORT = parseInt(process.env.PORT || '5000', 10);

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Mount routes
app.use('/api/reels', reelRoutes);
app.use('/api/interactions', interactionRoutes);
app.use('/api', interestRoutes);
app.use('/api', recommendationRoutes);
app.use('/api/demo', demoRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'LearnReel AI Backend',
    firebaseStatus: isFirebaseInitialized ? 'Connected' : 'Offline/Demo Mode',
    geminiStatus: process.env.GEMINI_API_KEY ? 'Configured' : 'Offline/Fallback Engine',
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    error: 'An internal server error occurred',
    message: err.message || 'Unexpected failure'
  });
});

function startServer(portToTry) {
  const server = app.listen(portToTry, () => {
    console.log(`====================================================`);
    console.log(`🚀 LearnReel AI Backend Server running on port ${portToTry}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Firebase Admin: ${isFirebaseInitialized ? 'Connected' : 'Offline In-Memory Mode'}`);
    console.log(`Gemini API: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Offline Fallback Engine'}`);
    console.log(`====================================================`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`Port ${portToTry} in use. Retrying on port ${portToTry + 1}...`);
      startServer(portToTry + 1);
    } else {
      console.error('Server listen error:', err);
    }
  });
}

startServer(PORT);
