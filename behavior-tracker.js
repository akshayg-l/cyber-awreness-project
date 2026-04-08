/**
 * Behavior Tracker - Frontend Bot Detection
 * Tracks user interactions to detect automated/bot behavior
 */

class BehaviorTracker {
  constructor() {
    this.data = {
      // Mouse movement tracking
      mouseMovements: [],
      lastMousePosition: { x: 0, y: 0 },
      lastMouseTime: 0,
      
      // Click tracking
      clickTimings: [],
      lastClickTime: 0,
      
      // Keystroke tracking
      keystrokeIntervals: [],
      lastKeyPressTime: 0,
      keyPressTimes: [],
      
      // Scroll tracking
      scrollActivity: 0,
      scrollEvents: [],
      
      // Page interaction
      interactionCount: 0,
      timeOnPage: 0,
      pageLoadTime: Date.now(),
      
      // Form interactions
      formFieldFocusTimes: [],
      formFieldClicks: [],
      
      // Additional signals
      touchEvents: [],
      pointerEvents: [],
    };
    
    this.isTracking = false;
    this.typingStartTime = null;
    this.totalKeystrokes = 0;
  }

  /**
   * Initialize the behavior tracker
   */
  init() {
    if (this.isTracking) return;
    
    this.isTracking = true;
    this.data.pageLoadTime = Date.now();
    this.attachEventListeners();
    console.log('🔍 Behavior tracking initialized');
  }

  /**
   * Attach all event listeners
   */
  attachEventListeners() {
    // Mouse movement tracking
    document.addEventListener('mousemove', (e) => this.trackMouseMovement(e), { passive: true });
    
    // Click tracking
    document.addEventListener('click', (e) => this.trackClick(e), { passive: true });
    
    // Keystroke tracking
    document.addEventListener('keydown', (e) => this.trackKeystroke(e), { passive: true });
    
    // Scroll tracking
    document.addEventListener('scroll', (e) => this.trackScroll(e), { passive: true });
    
    // Touch events (for mobile)
    document.addEventListener('touchstart', (e) => this.trackTouch(e), { passive: true });
    document.addEventListener('touchmove', (e) => this.trackTouch(e), { passive: true });
    
    // Pointer events
    document.addEventListener('pointermove', (e) => this.trackPointer(e), { passive: true });
    
    // Form field interactions
    document.addEventListener('focus', (e) => this.trackFieldFocus(e), true);
    document.addEventListener('blur', (e) => this.trackFieldBlur(e), true);
    
    // Visibility change (detect tab switching)
    document.addEventListener('visibilitychange', () => this.trackVisibilityChange());
  }

  /**
   * Track mouse movement
   */
  trackMouseMovement(event) {
    const now = Date.now();
    const x = event.clientX;
    const y = event.clientY;
    
    if (this.data.lastMouseTime > 0) {
      const timeDiff = now - this.data.lastMouseTime;
      const distance = Math.sqrt(
        Math.pow(x - this.data.lastMousePosition.x, 2) + 
        Math.pow(y - this.data.lastMousePosition.y, 2)
      );
      
      const speed = distance / timeDiff; // pixels per ms
      
      this.data.mouseMovements.push({
        x,
        y,
        speed,
        timestamp: now
      });
      
      // Keep only last 50 movements
      if (this.data.mouseMovements.length > 50) {
        this.data.mouseMovements.shift();
      }
    }
    
    this.data.lastMousePosition = { x, y };
    this.data.lastMouseTime = now;
    this.data.interactionCount++;
  }

  /**
   * Track clicks
   */
  trackClick(event) {
    const now = Date.now();
    
    if (this.data.lastClickTime > 0) {
      const timeBetweenClicks = now - this.data.lastClickTime;
      this.data.clickTimings.push(timeBetweenClicks);
      
      // Keep only last 20 click timings
      if (this.data.clickTimings.length > 20) {
        this.data.clickTimings.shift();
      }
    }
    
    this.data.lastClickTime = now;
    this.data.interactionCount++;
  }

  /**
   * Track keystrokes
   */
  trackKeystroke(event) {
    const now = Date.now();
    
    // Only track printable characters in form fields
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      if (this.data.lastKeyPressTime > 0) {
        const interval = now - this.data.lastKeyPressTime;
        this.data.keystrokeIntervals.push(interval);
        
        // Keep only last 50 intervals
        if (this.data.keystrokeIntervals.length > 50) {
          this.data.keystrokeIntervals.shift();
        }
      }
      
      this.data.lastKeyPressTime = now;
      this.data.keyPressTimes.push(now);
      this.totalKeystrokes++;
      this.data.interactionCount++;
    }
  }

  /**
   * Track scroll activity
   */
  trackScroll(event) {
    this.data.scrollActivity += 1;
    this.data.scrollEvents.push({
      timestamp: Date.now(),
      scrollY: window.scrollY
    });
    
    // Keep only last 30 scroll events
    if (this.data.scrollEvents.length > 30) {
      this.data.scrollEvents.shift();
    }
  }

  /**
   * Track touch events
   */
  trackTouch(event) {
    this.data.touchEvents.push({
      type: event.type,
      timestamp: Date.now(),
      touches: event.touches ? event.touches.length : 0
    });
    
    // Keep only last 20 touch events
    if (this.data.touchEvents.length > 20) {
      this.data.touchEvents.shift();
    }
  }

  /**
   * Track pointer events
   */
  trackPointer(event) {
    this.data.pointerEvents.push({
      x: event.clientX,
      y: event.clientY,
      timestamp: Date.now(),
      pointerType: event.pointerType
    });
    
    // Keep only last 30 pointer events
    if (this.data.pointerEvents.length > 30) {
      this.data.pointerEvents.shift();
    }
  }

  /**
   * Track form field focus
   */
  trackFieldFocus(event) {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      this.data.formFieldFocusTimes.push({
        field: event.target.name || event.target.id,
        timestamp: Date.now(),
        type: 'focus'
      });
      
      // Track typing start time
      if (event.target.type !== 'password' && event.target.type !== 'email') {
        this.typingStartTime = Date.now();
      }
    }
  }

  /**
   * Track form field blur
   */
  trackFieldBlur(event) {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      this.data.formFieldFocusTimes.push({
        field: event.target.name || event.target.id,
        timestamp: Date.now(),
        type: 'blur'
      });
    }
  }

  /**
   * Track visibility change (tab switching)
   */
  trackVisibilityChange() {
    if (document.hidden) {
      // User switched away from the page
      this.data.wasHidden = true;
      this.data.hiddenAt = Date.now();
    } else {
      // User came back to the page
      if (this.data.wasHidden && this.data.hiddenAt) {
        const timeHidden = Date.now() - this.data.hiddenAt;
        this.data.timeHidden = timeHidden;
      }
    }
  }

  /**
   * Calculate typing speed (characters per minute)
   */
  calculateTypingSpeed() {
    if (!this.typingStartTime || this.totalKeystrokes === 0) {
      return 0;
    }
    
    const timeSpentTyping = Date.now() - this.typingStartTime;
    const minutes = timeSpentTyping / 60000;
    const cpm = this.totalKeystrokes / minutes;
    
    return Math.round(cpm);
  }

  /**
   * Collect all behavior data
   */
  collectData() {
    const now = Date.now();
    this.data.timeOnPage = now - this.data.pageLoadTime;
    
    // Calculate typing speed
    const typingSpeed = this.calculateTypingSpeed();
    
    // Prepare final data object
    const behaviorData = {
      // Timing metrics
      timeOnPage: this.data.timeOnPage,
      interactionCount: this.data.interactionCount,
      typingSpeed: typingSpeed,
      
      // Mouse data (simplified for sending)
      mouseMovements: this.data.mouseMovements.map(m => ({
        speed: m.speed,
        timestamp: m.timestamp
      })),
      
      // Click data
      clickTimings: this.data.clickTimings,
      
      // Keystroke data
      keystrokeIntervals: this.data.keystrokeIntervals,
      
      // Scroll data
      scrollActivity: this.data.scrollActivity,
      
      // Additional signals
      hasMouse: this.data.mouseMovements.length > 0,
      hasTouch: this.data.touchEvents.length > 0,
      hasPointer: this.data.pointerEvents.length > 0,
      totalKeystrokes: this.totalKeystrokes,
      
      // Page visibility
      wasHidden: this.data.wasHidden,
      timeHidden: this.data.timeHidden || 0,
      
      // Timestamp
      collectedAt: now
    };
    
    return behaviorData;
  }

  /**
   * Reset the tracker
   */
  reset() {
    this.data = {
      mouseMovements: [],
      lastMousePosition: { x: 0, y: 0 },
      lastMouseTime: 0,
      clickTimings: [],
      lastClickTime: 0,
      keystrokeIntervals: [],
      lastKeyPressTime: 0,
      keyPressTimes: [],
      scrollActivity: 0,
      scrollEvents: [],
      interactionCount: 0,
      timeOnPage: 0,
      pageLoadTime: Date.now(),
      formFieldFocusTimes: [],
      formFieldClicks: [],
      touchEvents: [],
      pointerEvents: [],
    };
    this.typingStartTime = null;
    this.totalKeystrokes = 0;
  }
}

// Create global instance
window.behaviorTracker = new BehaviorTracker();

