/**
 * AI Bot Detector Middleware
 * Analyzes user behavior and detects bot activity
 */

import behaviorAnalyzer from '../utils/behaviorAnalyzer.js';
import AttackLog from '../models/AttackLog.js';

/**
 * Get client IP address from request
 */
const getClientIP = (req) => {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
         req.headers['x-real-ip'] ||
         req.connection?.remoteAddress ||
         req.socket?.remoteAddress ||
         'unknown';
};

/**
 * Main bot detection middleware
 * This middleware analyzes behavior data and blocks/allows requests
 */
export const aiBotDetector = async (req, res, next) => {
  try {
    // Only apply to login and signup endpoints
    const authEndpoints = ['/api/auth/login', '/api/auth/signup'];
    if (!authEndpoints.includes(req.path)) {
      return next();
    }

    // Get behavior data from request body
    const { behaviorData } = req.body;

    // If no behavior data, treat as suspicious
    if (!behaviorData) {
      console.log('⚠️  No behavior data provided');
      // Allow but log as suspicious - not blocking yet for backward compatibility
      req.botAnalysis = {
        classification: 'SUSPICIOUS',
        riskScore: 30,
        factors: ['No behavior data provided']
      };
      return next();
    }

    // Analyze behavior using AI detector
    const analysis = behaviorAnalyzer.analyze(behaviorData);
    
    // Add IP and user info to analysis
    const clientIP = getClientIP(req);
    analysis.ipAddress = clientIP;
    analysis.userAgent = req.headers['user-agent'];
    analysis.endpoint = req.path;
    analysis.method = req.method;

    // Store analysis in request for later use
    req.botAnalysis = analysis;

    // Log to MongoDB (async, don't wait)
    try {
      await AttackLog.logAttack({
        ipAddress: clientIP,
        userAgent: req.headers['user-agent'] || 'Unknown',
        endpoint: req.path,
        method: req.method,
        classification: analysis.classification,
        riskScore: analysis.riskScore,
        factors: analysis.factors,
        behaviorData: behaviorData,
        blocked: analysis.classification === 'BOT',
        timestamp: new Date()
      });
    } catch (logError) {
      console.error('Error logging to AttackLog:', logError);
    }

    // Handle based on classification
    if (analysis.classification === 'BOT') {
      console.log(`🚫 Bot detected from IP: ${clientIP}, Risk Score: ${analysis.riskScore}`);
      return res.status(403).json({
        error: 'Bot activity detected',
        message: 'Automated activity detected. Please try again.',
        code: 'BOT_DETECTED'
      });
    }

    if (analysis.classification === 'SUSPICIOUS') {
      console.log(`⚠️  Suspicious activity from IP: ${clientIP}, Risk Score: ${analysis.riskScore}`);
      // Allow but add warning header
      res.set('X-Security-Warning', 'Suspicious activity detected');
    }

    // Human - allow through
    console.log(`✅ Human verified from IP: ${clientIP}, Risk Score: ${analysis.riskScore}`);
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
};

/**
 * Rate limiting with bot detection
 * Combines express-rate-limit with behavior analysis
 */
export const createRateLimiter = (options = {}) => {
  // Import here to avoid circular dependencies
  const rateLimit = require('express-rate-limit');
  
  return rateLimit({
    windowMs: options.windowMs || 15 * 60 * 1000, // 15 minutes
    max: options.max || 100, // limit each IP to 100 requests per windowMs
    message: {
      error: 'Too many requests',
      message: 'Too many attempts from this IP, please try again later.',
      code: 'RATE_LIMIT_EXCEEDED'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: async (req, res, next, options) => {
      // Log the rate limit violation
      const clientIP = getClientIP(req);
      
      try {
        await AttackLog.logAttack({
          ipAddress: clientIP,
          userAgent: req.headers['user-agent'] || 'Unknown',
          endpoint: req.path,
          method: req.method,
          classification: 'BOT',
          riskScore: 100,
          factors: ['Rate limit exceeded'],
          behaviorData: req.body.behaviorData || {},
          blocked: true,
          timestamp: new Date()
        });
      } catch (logError) {
        console.error('Error logging rate limit:', logError);
      }

      res.status(options.statusCode).json(options.message);
    }
  });
};

/**
 * IP Blocking middleware
 * Check against known malicious IPs
 */
export const ipBlocker = async (req, res, next) => {
  const clientIP = getClientIP(req);
  
  // List of known malicious IP patterns (simplified - in production, use a database)
  const suspiciousIPs = [
    // Add known bad IPs here
  ];

  if (suspiciousIPs.includes(clientIP)) {
    return res.status(403).json({
      error: 'Access denied',
      message: 'Your IP has been blocked.',
      code: 'IP_BLOCKED'
    });
  }

  next();
};

export default aiBotDetector;

