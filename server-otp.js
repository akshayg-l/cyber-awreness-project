/**
 * Main Server File - Node.js + Express + MongoDB
 * Cyber Security Awareness Platform with Email OTP Verification
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Import routes
import authRoutes from './routes/auth.js';

// Import security middleware
import { 
  securityHeaders, 
  generalLimiter, 
  authLimiter,
  otpLimiter 
} from './middleware/security.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cyber-awareness';

// ================== MIDDLEWARE ==================

// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
app.use(generalLimiter);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static('.'));

// ================== DATABASE ==================

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️  Running without database - some features may not work');
  }
};

connectDB();

// ================== ROUTES ==================

// Health check
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Cyber Security API</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        h1 { color: #1e3a5f; }
        .status { padding: 15px; background: #dcfce7; border-radius: 8px; color: #166534; }
        .endpoints { margin-top: 20px; }
        .endpoint { background: #f1f5f9; padding: 10px; margin: 5px 0; border-radius: 5px; }
      </style>
    </head>
    <body>
      <h1>🛡️ Cyber Security Awareness API</h1>
      <div class="status">✅ Server is running</div>
      <div class="endpoints">
        <h3>Available Endpoints:</h3>
        <div class="endpoint">POST /api/auth/signup - Register new user</div>
        <div class="endpoint">POST /api/auth/login - Login (sends OTP)</div>
        <div class="endpoint">POST /api/auth/verify-otp - Verify OTP</div>
        <div class="endpoint">POST /api/auth/resend-otp - Resend OTP</div>
        <div class="endpoint">GET /api/auth/profile - Get user profile</div>
      </div>
    </body>
    </html>
  `);
});

// Auth routes with rate limiting
app.use('/api/auth', authRoutes);

// ================== ERROR HANDLING ==================

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ================== START SERVER ==================

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║   🛡️ Cyber Security Awareness API Running          ║
╠═══════════════════════════════════════════════════════╣
║   Port: ${PORT}                                        ║
║   Environment: ${process.env.NODE_ENV || 'development'}                   ║
║   Database: MongoDB                                   ║
╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;

