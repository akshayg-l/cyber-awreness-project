/**
 * Behavior Analyzer - AI Bot Detection Engine
 * Analyzes user behavior patterns to detect bots
 */

class BehaviorAnalyzer {
  constructor() {
    // Thresholds for classification
    this.thresholds = {
      typingSpeed: {
        min: 20,  // Minimum characters per minute (too fast = suspicious)
        max: 600  // Maximum characters per minute (too slow = suspicious)
      },
      mouseSpeed: {
        min: 0,   // px per ms (0 = no movement)
        max: 5    // px per ms (very fast = bot)
      },
      timeOnPage: {
        min: 500,  // Minimum ms (too fast = bot)
        max: 3600000 // Maximum ms (1 hour)
      },
      interactions: {
        min: 3    // Minimum interactions expected
      },
      clickTiming: {
        min: 0,   // ms between clicks (0 = multiple clicks very fast)
        max: 100   // ms (too fast = bot)
      }
    };
  }

  /**
   * Analyze behavior data and classify as Human, Suspicious, or Bot
   * @param {Object} behaviorData - User behavior metrics
   * @returns {Object} - Classification result with score and classification
   */
  analyze(behaviorData) {
    let riskScore = 0;
    let factors = [];

    // Analyze typing speed
    if (behaviorData.typingSpeed !== undefined) {
      const typingResult = this.analyzeTypingSpeed(behaviorData.typingSpeed);
      riskScore += typingResult.score;
      if (typingResult.flag) factors.push(typingResult.flag);
    }

    // Analyze mouse movement
    if (behaviorData.mouseMovements !== undefined) {
      const mouseResult = this.analyzeMouseMovement(behaviorData.mouseMovements);
      riskScore += mouseResult.score;
      if (mouseResult.flag) factors.push(mouseResult.flag);
    }

    // Analyze time on page
    if (behaviorData.timeOnPage !== undefined) {
      const timeResult = this.analyzeTimeOnPage(behaviorData.timeOnPage);
      riskScore += timeResult.score;
      if (timeResult.flag) factors.push(timeResult.flag);
    }

    // Analyze interaction count
    if (behaviorData.interactionCount !== undefined) {
      const interactionResult = this.analyzeInteractionCount(behaviorData.interactionCount);
      riskScore += interactionResult.score;
      if (interactionResult.flag) factors.push(interactionResult.flag);
    }

    // Analyze scroll behavior
    if (behaviorData.scrollActivity !== undefined) {
      const scrollResult = this.analyzeScrollActivity(behaviorData.scrollActivity);
      riskScore += scrollResult.score;
      if (scrollResult.flag) factors.push(scrollResult.flag);
    }

    // Analyze click timing patterns
    if (behaviorData.clickTimings !== undefined) {
      const clickResult = this.analyzeClickTimings(behaviorData.clickTimings);
      riskScore += clickResult.score;
      if (clickResult.flag) factors.push(clickResult.flag);
    }

    // Analyze keystroke intervals
    if (behaviorData.keystrokeIntervals !== undefined) {
      const keystrokeResult = this.analyzeKeystrokeIntervals(behaviorData.keystrokeIntervals);
      riskScore += keystrokeResult.score;
      if (keystrokeResult.flag) factors.push(keystrokeResult.flag);
    }

    // Check for perfect timing (bot indicator)
    if (behaviorData.keystrokeIntervals && behaviorData.keystrokeIntervals.length > 0) {
      const perfectTimingResult = this.checkPerfectTiming(behaviorData.keystrokeIntervals);
      riskScore += perfectTimingResult.score;
      if (perfectTimingResult.flag) factors.push(perfectTimingResult.flag);
    }

    // Normalize score to 0-100
    const normalizedScore = Math.min(100, riskScore);

    // Classify based on score
    let classification;
    if (normalizedScore >= 70) {
      classification = 'BOT';
    } else if (normalizedScore >= 40) {
      classification = 'SUSPICIOUS';
    } else {
      classification = 'HUMAN';
    }

    return {
      classification,
      riskScore: normalizedScore,
      factors,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Analyze typing speed (characters per minute)
   */
  analyzeTypingSpeed(typingSpeed) {
    if (typingSpeed < this.thresholds.typingSpeed.min) {
      return { score: 30, flag: 'Extremely slow typing (potential automation)' };
    }
    if (typingSpeed > this.thresholds.typingSpeed.max) {
      return { score: 40, flag: 'Extremely fast typing (potential bot)' };
    }
    // Check for unnatural consistency (all keystrokes same timing)
    return { score: 0, flag: null };
  }

  /**
   * Analyze mouse movement patterns
   */
  analyzeMouseMovement(mouseMovements) {
    if (!mouseMovements || mouseMovements.length === 0) {
      return { score: 20, flag: 'No mouse movement detected' };
    }

    // Check for perfect linear movements (bot indicator)
    const speeds = mouseMovements.map(m => m.speed);
    const avgSpeed = speeds.reduce((a, b) => a + b, 0) / speeds.length;
    
    // Check if all movements are at exact same speed (bot-like)
    const variance = speeds.reduce((sum, speed) => sum + Math.pow(speed - avgSpeed, 2), 0) / speeds.length;
    if (variance < 0.01 && speeds.length > 5) {
      return { score: 35, flag: 'Suspiciously consistent mouse movement' };
    }

    // Check for extremely fast movements
    if (avgSpeed > this.thresholds.mouseSpeed.max) {
      return { score: 30, flag: 'Abnormally fast mouse movements' };
    }

    return { score: 0, flag: null };
  }

  /**
   * Analyze time spent on page
   */
  analyzeTimeOnPage(timeOnPage) {
    if (timeOnPage < this.thresholds.timeOnPage.min) {
      return { score: 25, flag: 'Submitted too quickly (possible bot)' };
    }
    return { score: 0, flag: null };
  }

  /**
   * Analyze number of interactions
   */
  analyzeInteractionCount(interactionCount) {
    if (interactionCount < this.thresholds.interactions.min) {
      return { score: 20, flag: 'Too few interactions (potential bot)' };
    }
    return { score: 0, flag: null };
  }

  /**
   * Analyze scroll activity
   */
  analyzeScrollActivity(scrollActivity) {
    if (!scrollActivity || scrollActivity === 0) {
      return { score: 10, flag: 'No scroll activity' };
    }
    return { score: 0, flag: null };
  }

  /**
   * Analyze click timing patterns
   */
  analyzeClickTimings(clickTimings) {
    if (!clickTimings || clickTimings.length === 0) {
      return { score: 0, flag: null };
    }

    // Check for multiple clicks at exact same interval
    const uniqueTimings = new Set(clickTimings);
    if (uniqueTimings.size === 1 && clickTimings.length > 2) {
      return { score: 35, flag: 'Suspicious click pattern (exact intervals)' };
    }

    return { score: 0, flag: null };
  }

  /**
   * Analyze keystroke intervals
   */
  analyzeKeystrokeIntervals(intervals) {
    if (!intervals || intervals.length < 3) {
      return { score: 0, flag: null };
    }

    // Calculate variance in typing intervals
    const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const variance = intervals.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / intervals.length;
    const stdDev = Math.sqrt(variance);

    // Very low variance = bot (consistent timing)
    if (stdDev < 10 && intervals.length > 5) {
      return { score: 30, flag: 'Suspiciously consistent keystroke timing' };
    }

    return { score: 0, flag: null };
  }

  /**
   * Check for perfect/robotic timing patterns
   */
  checkPerfectTiming(intervals) {
    if (!intervals || intervals.length < 3) {
      return { score: 0, flag: null };
    }

    // Check if all intervals are identical (bot)
    const firstInterval = intervals[0];
    const allSame = intervals.every(i => i === firstInterval);
    
    if (allSame) {
      return { score: 50, flag: 'Perfect timing detected (definite bot behavior)' };
    }

    return { score: 0, flag: null };
  }
}

export default new BehaviorAnalyzer();

