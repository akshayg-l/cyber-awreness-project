/**
 * Send OTP Utility
 * Handles sending OTP emails using Nodemailer with Gmail SMTP
 */

import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

/**
 * Send OTP email
 * @param {string} email - Recipient email address
 * @param {string} otp - 6-digit OTP
 * @param {string} name - User's name (optional)
 * @returns {Promise<boolean>} - True if email sent successfully
 */
export const sendOTPEmail = async (email, otp, name = 'User') => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Cyber Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: '🔐 Your Login Verification Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
            .container { max-width: 500px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 10px; }
            .header { text-align: center; margin-bottom: 30px; }
            .otp-code { font-size: 36px; font-weight: bold; letter-spacing: 10px; color: #2563eb; text-align: center; padding: 20px; background: #f0f9ff; border-radius: 8px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🔐 Login Verification</h2>
              <p>Hello ${name},</p>
              <p>Your verification code for login is:</p>
            </div>
            <div class="otp-code">${otp}</div>
            <p style="text-align: center; margin-top: 20px;">
              This code will expire in <strong>5 minutes</strong>.
            </p>
            <p style="text-align: center; color: #666;">
              If you didn't request this code, please ignore this email.
            </p>
            <div class="footer">
              <p>© 2026 Cyber Security Awareness Project</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ OTP email sent to ${email}: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending OTP email:', error.message);
    return false;
  }
};

/**
 * Send welcome email after registration
 * @param {string} email - Recipient email address
 * @param {string} name - User's name
 */
export const sendWelcomeEmail = async (email, name) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Cyber Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: '🎉 Welcome to Cyber Security Awareness!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
            .container { max-width: 500px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <h2>🎉 Welcome, ${name}!</h2>
            <p>Thank you for registering with Cyber Security Awareness.</p>
            <p>You can now:</p>
            <ul>
              <li>Take security quizzes</li>
              <li>Learn about phishing, malware, and more</li>
              <li>Track your progress</li>
              <li>Access interactive labs</li>
            </ul>
            <p>Stay safe online!</p>
            <p>Best regards,<br>The Cyber Security Team</p>
          </div>
        </body>
        </html>
      `
    };
    
    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending welcome email:', error.message);
    return false;
  }
};

export default { sendOTPEmail, sendWelcomeEmail };

