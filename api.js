// API Helper for Cyber Awareness Platform
const API_BASE = "";

const api = {
  // ================== AUTH ==================
  
  async signup(username, email, password, captchaToken, behaviorData) {
    const response = await fetch(`${API_BASE}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, captchaToken, behaviorData })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Signup failed");
    return data;
  },

  async login(usernameOrEmail, password, captchaToken, behaviorData) {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernameOrEmail, password, captchaToken, behaviorData })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Login failed");
    return data;
  },

  async getProfile() {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/auth/profile`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to get profile");
    return data;
  },

  async updateProfile(userData) {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/auth/profile`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(userData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to update profile");
    return data;
  },

  // ================== QUIZ ==================

  async saveQuizResult(score, total, segment = 'general') {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/quiz/results`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ score, total, segment })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to save quiz result");
    return data;
  },

  async getQuizHistory() {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/quiz/history`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to get quiz history");
    return data;
  },

  // ================== LAB ==================

  async saveLabProgress(labId, completed) {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/lab/progress`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ labId, completed })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to save lab progress");
    return data;
  },

  async getLabProgress() {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/lab/progress`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to get lab progress");
    return data;
  },

  // ================== ATTACK SIMULATOR ==================

  async saveAttackSimResult(scenario, completed) {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/attack-sim/results`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ scenario, completed })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to save attack sim result");
    return data;
  },

  // ================== CHATBOT ==================

  async sendChatMessage(message) {
    const userId = localStorage.getItem("userId");
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, userId })
    });
    const data = await response.json();
    return data.reply;
  },

  // ================== DATA MIGRATION ==================

  async migrateData(userData, quizResults, labProgress) {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE}/api/migrate`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ userData, quizResults, labProgress })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Migration failed");
    return data;
  },

  // ================== UTILS ==================

  isAuthenticated() {
    return !!localStorage.getItem("token");
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
  },

  getUserId() {
    return localStorage.getItem("userId");
  }
};

// Export for use in other files
window.api = api;

