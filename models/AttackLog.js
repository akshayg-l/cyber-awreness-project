/**
 * AttackLog Model - MongoDB Schema
 * Stores suspicious bot activity and attack attempts
 */

import mongoose from 'mongoose';

const AttackLogSchema = new mongoose.Schema({
  ipAddress: {
    type: String,
    required: true,
    index: true
  },
  userAgent: {
    type: String,
    default: 'Unknown'
  },
  endpoint: {
    type: String,
    required: true
  },
  method: {
    type: String,
    enum: ['GET', 'POST', 'PUT', 'DELETE'],
    required: true
  },
  classification: {
    type: String,
    enum: ['BOT', 'SUSPICIOUS', 'HUMAN'],
    required: true
  },
  riskScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  factors: [{
    type: String
  }],
  behaviorData: {
    typingSpeed: Number,
    mouseMovements: Array,
    timeOnPage: Number,
    interactionCount: Number,
    scrollActivity: Number,
    clickTimings: Array,
    keystrokeIntervals: Array
  },
  blocked: {
    type: Boolean,
    default: false
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  // Additional context
  username: String,
  email: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

// Index for efficient querying
AttackLogSchema.index({ ipAddress: 1, timestamp: -1 });
AttackLogSchema.index({ classification: 1, timestamp: -1 });

// Static method to log attack
AttackLogSchema.statics.logAttack = async function(data) {
  try {
    const log = new this(data);
    await log.save();
    return log;
  } catch (error) {
    console.error('Error logging attack:', error);
    return null;
  }
};

// Static method to get recent attacks
AttackLogSchema.statics.getRecentAttacks = async function(limit = 100) {
  return this.find()
    .sort({ timestamp: -1 })
    .limit(limit);
};

// Static method to get attacks by IP
AttackLogSchema.statics.getAttacksByIP = async function(ipAddress, limit = 50) {
  return this.find({ ipAddress })
    .sort({ timestamp: -1 })
    .limit(limit);
};

// Static method to get attack statistics
AttackLogSchema.statics.getStats = async function(startDate, endDate) {
  const match = {};
  
  if (startDate || endDate) {
    match.timestamp = {};
    if (startDate) match.timestamp.$gte = startDate;
    if (endDate) match.timestamp.$lte = endDate;
  }

  return this.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$classification',
        count: { $sum: 1 },
        avgRiskScore: { $avg: '$riskScore' },
        uniqueIPs: { $addToSet: '$ipAddress' }
      }
    }
  ]);
};

const AttackLog = mongoose.model('AttackLog', AttackLogSchema);

export default AttackLog;

