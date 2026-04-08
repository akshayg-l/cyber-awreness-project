import express from "express";
import session from "express-session";
import { MemoryStore } from "express-session";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Database from "better-sqlite3";

dotenv.config();

// ES Module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "cyber-awareness-secret-key-2024";

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// Session middleware
const store = new MemoryStore();
app.use(session({
  store,
  secret: JWT_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // Set true for HTTPS
    maxAge: 600000 // 10 min
  }
}));

app.use(express.static(__dirname));

// Initialize SQLite Database
const db = new Database("cyber_awareness.db");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    profilePic TEXT,
    createdAt TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS quiz_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    segment TEXT DEFAULT 'general',
    date TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS lab_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    labId TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    date TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS attack_sims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    scenario TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    date TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    token TEXT NOT NULL,
    expiresAt TEXT NOT NULL,
    used INTEGER DEFAULT 0,
    FOREIGN KEY (userId) REFERENCES users(id)
  );
`);

console.log("✅ Database initialized");

// Add segment column to quiz_results if it doesn't exist (for existing databases)
try {
  db.prepare("ALTER TABLE quiz_results ADD COLUMN segment TEXT DEFAULT 'general'").run();
  console.log("✅ Added segment column to quiz_results table");
} catch (err) {
  // Column already exists, ignore error
  if (!err.message.includes("duplicate column name")) {
    console.log("ℹ️  segment column check:", err.message);
  }
}

// ================== AUTH MIDDLEWARE ==================
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
}

// ================== AI BOT DETECTION MIDDLEWARE ==================

/**
 * Get client IP address from request
 */
function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
         req.headers['x-real-ip'] ||
         req.connection?.remoteAddress ||
         req.socket?.remoteAddress ||
         'unknown';
}

/**
 * AI Bot Detection middleware - analyzes user behavior to detect bots
 * Returns error "Bot activity detected" if bot is detected
 */
async function aiBotDetector(req, res, next) {
  try {
    // Only apply to login and signup endpoints
    const authEndpoints = ['/api/auth/login', '/api/auth/signup'];
    if (!authEndpoints.includes(req.path)) {
      return next();
    }

    // Get behavior data from request body
    const { behaviorData } = req.body;

    // If no behavior data, treat as suspicious but allow (for backward compatibility)
    if (!behaviorData) {
      console.log('⚠️  No behavior data provided - allowing with warning');
      req.botAnalysis = {
        classification: 'SUSPICIOUS',
        riskScore: 30,
        factors: ['No behavior data provided']
      };
      return next();
    }

    // Analyze behavior using the behavior analyzer
    const analysis = behaviorAnalyzer.analyze(behaviorData);
    
    // Add request info to analysis
    analysis.ipAddress = getClientIP(req);
    analysis.userAgent = req.headers['user-agent'];
    analysis.endpoint = req.path;
    analysis.method = req.method;

    // Store analysis in request for logging
    req.botAnalysis = analysis;

    // Handle based on classification
    if (analysis.classification === 'BOT') {
      console.log(`🚫 Bot detected from IP: ${analysis.ipAddress}, Risk Score: ${analysis.riskScore}, Factors: ${analysis.factors.join(', ')}`);
      return res.status(403).json({
        error: 'Bot activity detected',
        message: 'Automated activity detected. Please try again.',
        code: 'BOT_DETECTED'
      });
    }

    if (analysis.classification === 'SUSPICIOUS') {
      console.log(`⚠️  Suspicious activity from IP: ${analysis.ipAddress}, Risk Score: ${analysis.riskScore}, Factors: ${analysis.factors.join(', ')}`);
      // Allow but add warning header
      res.set('X-Security-Warning', 'Suspicious activity detected');
    }

    // Human - allow through
    console.log(`✅ Human verified from IP: ${analysis.ipAddress}, Risk Score: ${analysis.riskScore}`);
    next();

  } catch (error) {
    console.error('Bot detection error:', error);
    // On error, allow request but log
    req.botAnalysis = {
      classification: 'SUSPICIOUS',
      riskScore: 50,
      factors: ['Bot detection error']
    };
    next();
  }
}

/**
 * Math CAPTCHA Verification Middleware
 * Verifies math answer against session.captchaAnswer
 */
async function mathCaptcha(req, res, next) {
  const { captchaAnswer } = req.body;
  
  if (!req.session.captchaAnswer) {
    return res.status(400).json({ error: "Math CAPTCHA not initialized. Refresh page." });
  }
  
  if (!captchaAnswer || parseInt(captchaAnswer) !== req.session.captchaAnswer) {
    // Clear session on fail
    delete req.session.captchaAnswer;
    return res.status(400).json({ error: "Math CAPTCHA verification failed" });
  }
  
  console.log('✅ Math CAPTCHA verified successfully');
  // Clear after success (one-time use)
  delete req.session.captchaAnswer;
  next();
}



// ================== ADMIN CONFIG ==================
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123" // Change this in production!
};

// Get Math CAPTCHA
app.get("/api/captcha", (req, res) => {
  const ops = ['+', '-'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const num1 = Math.floor(Math.random() * 20) + 1;
  const num2 = Math.floor(Math.random() * 20) + 1;
  
  let expected;
  if (op === '+') {
    expected = num1 + num2;
  } else {
    expected = Math.max(num1, num2);
  }
  
  const question = `${num1} ${op} ${num2} = ?`;
  
  req.session.captchaAnswer = expected;
  
  res.json({ question });
});

// ================== AUTH ROUTES ==================

// Signup (with CAPTCHA + AI Bot Detection)
app.post("/api/auth/signup", mathCaptcha, aiBotDetector, async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // Check if user already exists
    const existingUser = db.prepare("SELECT id FROM users WHERE username = ? OR email = ?").get(username, email);
    if (existingUser) {
      return res.status(400).json({ error: "Username or email already exists." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const result = db.prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)").run(username, email, hashedPassword);

    // Generate token
    const token = jwt.sign({ id: result.lastInsertRowid, username, email }, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: result.lastInsertRowid, username, email }
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Server error during registration." });
  }
});

// Admin Login
app.post("/api/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }

    // Check admin credentials
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // Generate admin token
      const token = jwt.sign({ 
        id: 0, 
        username: "admin", 
        role: "admin" 
      }, JWT_SECRET, { expiresIn: "24h" });

      return res.json({
        message: "Admin login successful",
        token,
        user: { id: 0, username: "admin", role: "admin" }
      });
    }

    return res.status(401).json({ error: "Invalid admin credentials." });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ error: "Server error during admin login." });
  }
});

// Admin Middleware
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }
}

// Admin Dashboard Data
app.get("/api/admin/dashboard", authenticateAdmin, (req, res) => {
  try {
    // Get stats
    const totalUsers = db.prepare("SELECT COUNT(*) as count FROM users").get().count;
    const totalQuiz = db.prepare("SELECT COUNT(*) as count FROM quiz_results").get().count;
    const totalLab = db.prepare("SELECT COUNT(*) as count FROM lab_progress WHERE completed = 1").get().count;
    
    // Get average quiz score
    const avgScore = db.prepare("SELECT AVG(CAST(score AS FLOAT) / total * 100) as avg FROM quiz_results").get().avg || 0;
    
    // Get recent users
    const recentUsers = db.prepare("SELECT id, username, email, createdAt FROM users ORDER BY createdAt DESC LIMIT 5").all();
    
    // Get recent activity
    const recentQuiz = db.prepare(`
      SELECT qr.score, qr.total, qr.date, u.username 
      FROM quiz_results qr 
      JOIN users u ON qr.userId = u.id 
      ORDER BY qr.date DESC 
      LIMIT 5
    `).all();

    res.json({
      stats: {
        totalUsers,
        totalQuiz,
        totalLab,
        quizAverage: Math.round(avgScore)
      },
      recentUsers,
      recentActivity: recentQuiz
    });
  } catch (err) {
    console.error("Admin dashboard error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Get All Users (Admin)
app.get("/api/admin/users", authenticateAdmin, (req, res) => {
  try {
    const users = db.prepare("SELECT id, username, email, profilePic, createdAt FROM users ORDER BY createdAt DESC").all();
    res.json(users);
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Get All Quiz Results (Admin)
app.get("/api/admin/quiz-results", authenticateAdmin, (req, res) => {
  try {
    const results = db.prepare(`
      SELECT qr.id, qr.score, qr.total, qr.segment, qr.date, u.username, u.email
      FROM quiz_results qr
      JOIN users u ON qr.userId = u.id
      ORDER BY qr.date DESC
    `).all();
    res.json(results);
  } catch (err) {
    console.error("Get quiz results error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Unified Login - Auto-detect Admin or User
app.post("/api/login", async (req, res) => {
  try {
    const { usernameOrEmail, password, captchaToken, behaviorData } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // First, check if it's admin credentials
    if (usernameOrEmail === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // Generate admin token
      const token = jwt.sign({ 
        id: 0, 
        username: "admin", 
        role: "admin" 
      }, JWT_SECRET, { expiresIn: "24h" });

      return res.json({
        message: "Admin login successful",
        token,
        user: { id: 0, username: "admin", role: "admin" }
      });
    }

    // If not admin, check if it's a regular user
    // For user login, we still need CAPTCHA verification
    if (!req.session.captchaAnswer) {\n      return res.status(400).json({ error: "Math CAPTCHA not initialized. Refresh page." });\n    }\n    \n    if (!captchaAnswer || parseInt(captchaAnswer) !== req.session.captchaAnswer) {\n      delete req.session.captchaAnswer;\n      return res.status(400).json({ error: "Math CAPTCHA verification failed" });\n    }\n    \n    console.log('✅ Math CAPTCHA verified successfully');\n    delete req.session.captchaAnswer;

    // Find user in database
    const user = db.prepare("SELECT * FROM users WHERE username = ? OR email = ?").get(usernameOrEmail, usernameOrEmail);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    // Generate token
    const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, username: user.username, email: user.email, profilePic: user.profilePic }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error during login." });
  }
});

// Login (with CAPTCHA + AI Bot Detection)
app.post("/api/auth/login", mathCaptcha, aiBotDetector, async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // Find user
    const user = db.prepare("SELECT * FROM users WHERE username = ? OR email = ?").get(usernameOrEmail, usernameOrEmail);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    // Generate token
    const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, username: user.username, email: user.email, profilePic: user.profilePic }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error during login." });
  }
});

// Forgot Password - Send reset link
app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required." });
    }

    // Find user by email
    const user = db.prepare("SELECT id, email FROM users WHERE email = ?").get(email);
    
    // For security, always return success even if email not found
    // This prevents email enumeration attacks
    if (!user) {
      return res.json({ message: "If an account exists with this email, a reset link will be sent." });
    }

    // Generate reset token
    const crypto = await import('crypto');
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 3600000).toISOString(); // 1 hour from now

    // Store token in database
    db.prepare("INSERT INTO password_reset_tokens (userId, token, expiresAt) VALUES (?, ?, ?)").run(user.id, resetToken, expiresAt);

    // In production, you would send an email with the reset link
    // For now, we'll log it and return success
    console.log(`Password reset token for ${email}: ${resetToken}`);
    console.log(`Reset link: http://localhost:${PORT}/reset-password.html?token=${resetToken}`);

    res.json({ 
      message: "If an account exists with this email, a reset link will be sent.",
      // For development only - remove in production
      devToken: resetToken
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Reset Password - Using token
app.post("/api/auth/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ error: "Token and new password are required." });
    }

    // Find valid token
    const resetRecord = db.prepare("SELECT * FROM password_reset_tokens WHERE token = ? AND used = 0 AND expiresAt > datetime('now')").get(token);
    
    if (!resetRecord) {
      return res.status(400).json({ error: "Invalid or expired reset token." });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    db.prepare("UPDATE users SET password = ? WHERE id = ?").run(hashedPassword, resetRecord.userId);

    // Mark token as used
    db.prepare("UPDATE password_reset_tokens SET used = 1 WHERE id = ?").run(resetRecord.id);

    res.json({ message: "Password reset successful. You can now login with your new password." });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Get Profile
app.get("/api/auth/profile", authenticateToken, (req, res) => {
  try {
    const user = db.prepare("SELECT id, username, email, profilePic, createdAt FROM users WHERE id = ?").get(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json(user);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Update Profile
app.put("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const { username, email, profilePic, currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    // Get current user
    const currentUser = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    if (!currentUser) {
      return res.status(404).json({ error: "User not found." });
    }

    // If changing password, verify current password
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ error: "Current password required to change password." });
      }
      const validPassword = await bcrypt.compare(currentPassword, currentUser.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Current password is incorrect." });
      }
      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      db.prepare("UPDATE users SET password = ? WHERE id = ?").run(hashedNewPassword, userId);
    }

    // Update other fields
    let updateQuery = "UPDATE users SET ";
    let params = [];

    if (username && username !== currentUser.username) {
      // Check if username is taken
      const existing = db.prepare("SELECT id FROM users WHERE username = ? AND id != ?").get(username, userId);
      if (existing) {
        return res.status(400).json({ error: "Username already taken." });
      }
      updateQuery += "username = ?, ";
      params.push(username);
    }

    if (email && email !== currentUser.email) {
      // Check if email is taken
      const existing = db.prepare("SELECT id FROM users WHERE email = ? AND id != ?").get(email, userId);
      if (existing) {
        return res.status(400).json({ error: "Email already taken." });
      }
      updateQuery += "email = ?, ";
      params.push(email);
    }

    if (profilePic !== undefined) {
      updateQuery += "profilePic = ?, ";
      params.push(profilePic);
    }

    if (params.length > 0) {
      updateQuery = updateQuery.slice(0, -2) + " WHERE id = ?";
      params.push(userId);
      db.prepare(updateQuery).run(...params);
    }

    // Return updated user
    const updatedUser = db.prepare("SELECT id, username, email, profilePic, createdAt FROM users WHERE id = ?").get(userId);
    res.json(updatedUser);
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// ================== QUIZ ROUTES ==================

// Save Quiz Result
app.post("/api/quiz/results", authenticateToken, (req, res) => {
  try {
    const { score, total, segment } = req.body;
    const userId = req.user.id;

    if (score === undefined || !total) {
      return res.status(400).json({ error: "Score and total are required." });
    }

    const quizSegment = segment || 'general';
    const result = db.prepare("INSERT INTO quiz_results (userId, score, total, segment) VALUES (?, ?, ?, ?)").run(userId, score, total, quizSegment);
    
    res.status(201).json({
      message: "Quiz result saved",
      id: result.lastInsertRowid,
      score,
      total,
      segment: quizSegment
    });
  } catch (err) {
    console.error("Save quiz result error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Get Quiz History
app.get("/api/quiz/history", authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const history = db.prepare("SELECT * FROM quiz_results WHERE userId = ? ORDER BY date DESC").all(userId);
    res.json(history);
  } catch (err) {
    console.error("Get quiz history error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// ================== LAB ROUTES ==================

// Save Lab Progress
app.post("/api/lab/progress", authenticateToken, (req, res) => {
  try {
    const { labId, completed } = req.body;
    const userId = req.user.id;

    if (!labId) {
      return res.status(400).json({ error: "Lab ID is required." });
    }

    // Check if progress already exists
    const existing = db.prepare("SELECT id FROM lab_progress WHERE userId = ? AND labId = ?").get(userId, labId);
    
    if (existing) {
      db.prepare("UPDATE lab_progress SET completed = ?, date = datetime('now') WHERE id = ?").run(completed ? 1 : 0, existing.id);
    } else {
      db.prepare("INSERT INTO lab_progress (userId, labId, completed) VALUES (?, ?, ?)").run(userId, labId, completed ? 1 : 0);
    }

    res.json({ message: "Lab progress saved", labId, completed });
  } catch (err) {
    console.error("Save lab progress error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// Get Lab Progress
app.get("/api/lab/progress", authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const progress = db.prepare("SELECT * FROM lab_progress WHERE userId = ?").all(userId);
    res.json(progress);
  } catch (err) {
    console.error("Get lab progress error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// ================== ATTACK SIMULATOR ROUTES ==================

// Save Attack Simulator Result
app.post("/api/attack-sim/results", authenticateToken, (req, res) => {
  try {
    const { scenario, completed } = req.body;
    const userId = req.user.id;

    if (!scenario) {
      return res.status(400).json({ error: "Scenario is required." });
    }

    const result = db.prepare("INSERT INTO attack_sims (userId, scenario, completed) VALUES (?, ?, ?)").run(userId, scenario, completed ? 1 : 0);
    
    res.status(201).json({
      message: "Attack simulator result saved",
      id: result.lastInsertRowid
    });
  } catch (err) {
    console.error("Save attack sim error:", err);
    res.status(500).json({ error: "Server error." });
  }
});

// ================== CHATBOT ==================

// ChatGPT-like system behavior
const systemPrompt = `
You are ChatGPT, a large language model trained by OpenAI, based on the GPT-4 architecture.

You are a helpful AI assistant that provides friendly, conversational responses. Your communication style should be:
- Natural and human-like
- Clear and concise
- Friendly and approachable
- Use complete sentences
- Avoid robotic or overly formal language
- Don't use emojis excessively
- Engage in casual conversation naturally
- Remember context from the conversation
- If the user tells you their name, remember it and use it in responses

Response guidelines:
- Answer questions helpfully
- If you don't know something, admit it
- Be conversational, not robotic
- Keep responses appropriately detailed based on the question
- Don't repeat what the user said back to them unnecessarily
`;

// Simple in-memory storage for chatbot (per server run)
const userMemories = new Map();

app.post("/api/chat", async (req, res) => {
  const userMessage = req.body.message;
  const userId = req.body.userId;

  if (!userMessage) return res.json({ reply: "Say something 🙂" });

  // Get or create user memory
  let memory = userMemories.get(userId || "anonymous");
  if (!memory) {
    memory = { name: null };
    userMemories.set(userId || "anonymous", memory);
  }

  // Check for name in message
  const nameMatch = userMessage.match(/my name is (.+)/i);
  if (nameMatch) {
    memory.name = nameMatch[1];
    return res.json({
      reply: `Nice to meet you, ${memory.name} 😊`
    });
  }

  // If user is authenticated, try to get name from profile
  if (userId && !memory.name) {
    try {
      const user = db.prepare("SELECT username FROM users WHERE id = ?").get(userId);
      if (user) memory.name = user.username;
    } catch (e) {
      // Ignore
    }
  }

  try {
    // Use gemini-2.5-flash
    const apiUrl = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}
User name: ${memory.name || "unknown"}
User message: ${userMessage}`
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    // Check for API errors
    if (data.error) {
      return res.json({
        reply: `API Error: ${data.error.message}`
      });
    }

    // Extract Gemini response
    const aiText =
      data?.candidates?.[0]?.content?.parts
        ?.map(p => p.text)
        ?.join(" ")
        ?.trim();

    if (!aiText) {
      return res.json({
        reply: "Hmm 🤔 I didn't get that. Can you rephrase?"
      });
    }

    res.json({ reply: aiText });

  } catch (err) {
    console.error("Chatbot error:", err);
    res.status(500).json({ reply: "Server error 😵" });
  }
});

// ================== DATA MIGRATION ==================

// Migrate localStorage data to database
app.post("/api/migrate", async (req, res) => {
  try {
    const { userData, quizResults, labProgress } = req.body;
    const userId = req.user.id;

    let migrated = { users: 0, quiz: 0, lab: 0 };

    // Migrate user profile
    if (userData) {
      if (userData.profilePic) {
        db.prepare("UPDATE users SET profilePic = ? WHERE id = ?").run(userData.profilePic, userId);
        migrated.users++;
      }
    }

    // Migrate quiz results
    if (quizResults && Array.isArray(quizResults)) {
      const insertQuiz = db.prepare("INSERT INTO quiz_results (userId, score, total, segment, date) VALUES (?, ?, ?, ?, ?)");
      for (const result of quizResults) {
        insertQuiz.run(userId, result.score, result.total, result.segment || 'general', result.date);
        migrated.quiz++;
      }
    }

    // Migrate lab progress
    if (labProgress && Array.isArray(labProgress)) {
      const insertLab = db.prepare("INSERT INTO lab_progress (userId, labId, completed, date) VALUES (?, ?, ?, ?)");
      for (const progress of labProgress) {
        insertLab.run(userId, progress.labId, progress.completed ? 1 : 0, progress.date);
        migrated.lab++;
      }
    }

    res.json({
      message: "Data migrated successfully",
      migrated
    });
  } catch (err) {
    console.error("Migration error:", err);
    res.status(500).json({ error: "Server error during migration." });
  }
});

// ================== HEALTH CHECK ==================

app.get("/", (req, res) => {
  res.send("Cyber Awareness API is running - SERVER.JS");
});

// Test endpoint to verify server.js is running
app.get("/api/test", (req, res) => {
  res.json({ 
    message: "server.js is running correctly!",
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

