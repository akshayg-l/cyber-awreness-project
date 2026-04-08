/**
 * OTP Model - MongoDB Schema
 * Stores temporary OTP for email verification
 */

import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
    index: true
  },
  otp: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 300 } // Auto-delete after 5 minutes
  },
  attempts: {
    type: Number,
    default: 0
  },
  verified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for querying
otpSchema.index({ email: 1, createdAt: -1 });

// Static method to generate and store OTP
otpSchema.statics.generateOTP = async function(email) {
  // Delete any existing OTPs for this email
  await this.deleteMany({ email });
  
  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Set expiry to 5 minutes from now
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  
  // Create new OTP record
  const otpRecord = new this({
    email,
    otp,
    expiresAt,
    attempts: 0
  });
  
  await otpRecord.save();
  
  return otp;
};

// Static method to verify OTP
otpSchema.statics.verifyOTP = async function(email, enteredOTP) {
  // Find the most recent OTP for this email
  const otpRecord = await this.findOne({
    email,
    verified: false
  }).sort({ createdAt: -1 });
  
  if (!otpRecord) {
    return { valid: false, error: 'No OTP found. Please request a new OTP.' };
  }
  
  // Check if expired
  if (new Date() > otpRecord.expiresAt) {
    await this.deleteMany({ email });
    return { valid: false, error: 'OTP has expired. Please request a new OTP.' };
  }
  
  // Check if max attempts exceeded
  if (otpRecord.attempts >= 5) {
    await this.deleteMany({ email });
    return { valid: false, error: 'Maximum attempts exceeded. Please request a new OTP.' };
  }
  
  // Increment attempts
  otpRecord.attempts += 1;
  await otpRecord.save();
  
  // Check if OTP matches
  if (otpRecord.otp !== enteredOTP) {
    return { valid: false, error: 'Invalid OTP. Please try again.' };
  }
  
  // Mark as verified
  otpRecord.verified = true;
  await otpRecord.save();
  
  // Delete old OTPs
  await this.deleteMany({ email });
  
  return { valid: true, error: null };
};

const OTP = mongoose.model('OTP', otpSchema);

export default OTP;

