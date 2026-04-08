// Handle profile icon click
function handleProfileClick(event) {
    event.preventDefault();
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true') {
        window.location.href = 'profile.html';
    } else {
        alert('Please login or sign up to view your profile!');
    }
}

// Toggle dark/light theme
function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    const themeIcon = document.querySelector('.theme-toggle');
    if (themeIcon) {
        themeIcon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
    }
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.style.background = '#f1f5f9';
        document.body.style.color = '#0f172a';
    } else {
        document.body.style.background = '#0f172a';
        document.body.style.color = 'white';
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
    const themeIcon = document.querySelector('.theme-toggle');
    if (themeIcon) {
        themeIcon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
    }
}

function showTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(tab + '-tab').classList.add('active');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.type = field.type === 'password' ? 'text' : 'password';
    }
}

function handleSignup(event) {
    event.preventDefault();
    const username = document.getElementById('signup-username')?.value || document.getElementById('username').value;
    const email = document.getElementById('signup-email')?.value || document.getElementById('email').value;
    const password = document.getElementById('signup-password')?.value || document.getElementById('password').value;
    const confirmPassword = document.getElementById('signup-confirm-password')?.value || document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }
    
    const userData = {
        username: username,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('user', JSON.stringify(userData));
    alert('Signup successful! Please login.');
    window.location.href = 'login.html';
    return false;
}

function handleLogin(event) {
    event.preventDefault();
    const usernameOrEmail = document.getElementById('login-username')?.value || document.getElementById('username').value;
    const password = document.getElementById('login-password')?.value || document.getElementById('password').value;
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
        alert('No user found. Please sign up first.');
        return false;
    }
    
    const userData = JSON.parse(storedUser);
    
    if ((userData.username === usernameOrEmail || userData.email === usernameOrEmail) && userData.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        alert('Login successful!');
        window.location.href = 'profile.html';
    } else {
        alert('Invalid username/email or password!');
    }
    
    return false;
}

function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && window.location.pathname.includes('profile.html')) {
        alert('Please login first!');
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

function handleProfilePicChange(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const profilePicData = e.target.result;
            const userData = JSON.parse(localStorage.getItem('user'));
            userData.profilePic = profilePicData;
            localStorage.setItem('user', JSON.stringify(userData));
            
            const profilePicDisplay = document.getElementById('profile-pic-display');
            if (profilePicDisplay) {
                profilePicDisplay.style.backgroundImage = 'url(' + profilePicData + ')';
                profilePicDisplay.style.backgroundSize = 'cover';
                profilePicDisplay.style.backgroundPosition = 'center';
                const initial = document.getElementById('profile-pic-initial');
                if (initial) initial.style.display = 'none';
            }
            alert('Profile picture updated successfully!');
        };
        reader.readAsDataURL(file);
    }
}

function removeProfilePic() {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
        delete userData.profilePic;
        localStorage.setItem('user', JSON.stringify(userData));
        
        const profilePicDisplay = document.getElementById('profile-pic-display');
        const profilePicInitial = document.getElementById('profile-pic-initial');
        if (profilePicDisplay) {
            profilePicDisplay.style.backgroundImage = 'none';
            profilePicDisplay.style.backgroundColor = '#475569';
        }
        if (profilePicInitial) {
            profilePicInitial.style.display = 'flex';
            profilePicInitial.textContent = userData.username ? userData.username.charAt(0).toUpperCase() : '?';
        }
        alert('Profile picture removed!');
    }
}

function displayProfile() {
    const userData = localStorage.getItem('user');
    if (!userData) {
        alert('No user found. Please sign up first.');
        window.location.href = 'signup.html';
        return;
    }
    
    const user = JSON.parse(userData);
    
    const usernameElement = document.getElementById('profile-username');
    if (usernameElement) usernameElement.textContent = user.username;
    
    const emailElement = document.getElementById('profile-email');
    if (emailElement) emailElement.textContent = user.email;
    
    const dateElement = document.getElementById('profile-date');
    if (dateElement && user.createdAt) {
        const createdDate = new Date(user.createdAt);
        dateElement.textContent = createdDate.toLocaleDateString() + ' ' + createdDate.toLocaleTimeString();
    }
    
    const profilePicDisplay = document.getElementById('profile-pic-display');
    const profilePicInitial = document.getElementById('profile-pic-initial');
    if (profilePicDisplay && user.profilePic) {
        profilePicDisplay.style.backgroundImage = 'url(' + user.profilePic + ')';
        profilePicDisplay.style.backgroundSize = 'cover';
        profilePicDisplay.style.backgroundPosition = 'center';
        if (profilePicInitial) profilePicInitial.style.display = 'none';
    } else if (profilePicInitial && user.username) {
        profilePicInitial.textContent = user.username.charAt(0).toUpperCase();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    checkAuth();
    
    if (window.location.pathname.includes('profile.html')) {
        displayProfile();
    }
    
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    
    const loginForm = document.querySelector('.login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
});

// Chatbot functions
function toggleChatbot() {
    const popup = document.getElementById('chatbot-popup');
    if (popup) {
        if (popup.style.display === 'none' || popup.style.display === '') {
            popup.style.display = 'block';
        } else {
            popup.style.display = 'none';
        }
    }
}

const chatbotRules = [
    { keywords: ["phishing"], reply: "Phishing is a cyber attack where attackers trick users into revealing sensitive information using fake emails, links, or messages." },
    { keywords: ["password"], reply: "A strong password should include uppercase letters, lowercase letters, numbers, and special characters. Avoid using personal details." },
    { keywords: ["qr"], reply: "QR phishing hides malicious links inside QR codes. Always scan unknown QR codes using a QR security checker before opening." },
    { keywords: ["email"], reply: "Phishing emails often create urgency, contain suspicious links, and fail authentication checks like SPF, DKIM, or DMARC." },
    { keywords: ["link"], reply: "Suspicious links may use HTTP instead of HTTPS, strange domain names, URL shorteners, or misleading keywords." },
    { keywords: ["safe"], reply: "I can't guarantee safety, but I can help you identify common warning signs of cyber threats." },
    { keywords: ["malware", "virus"], reply: "Malware is malicious software designed to damage or gain unauthorized access to computer systems. Use antivirus software and avoid suspicious downloads." },
    { keywords: ["2fa", "two-factor"], reply: "Two-factor authentication adds an extra layer of security by requiring two forms of identification. Enable it on all important accounts." }
];

function chatbotSend() {
    const input = document.getElementById('chatbot-input');
    const messages = document.getElementById('chatbot-messages');
    const text = input.value.trim();
    if (!text) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.textContent = text;
    messages.appendChild(userMsg);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    const response = getChatbotResponse(text.toLowerCase());
    
    setTimeout(function() {
        const botMsg = document.createElement('div');
        botMsg.className = 'msg bot';
        botMsg.textContent = response;
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
    }, 500);
}

function getChatbotResponse(text) {
    for (var i = 0; i < chatbotRules.length; i++) {
        var rule = chatbotRules[i];
        for (var j = 0; j < rule.keywords.length; j++) {
            var key = rule.keywords[j];
            if (text.indexOf(key) !== -1) {
                return rule.reply;
            }
        }
    }
    return "That's a good question. Based on cyber-security awareness principles, always verify sources, avoid clicking unknown links, and use the security tools provided on this website.";
}
