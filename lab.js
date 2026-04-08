// Cyber Mini Lab - Interactive JavaScript
// Cyber Mini Lab - Interactive JavaScript

// Lab 1: Phishing Email Detector
const suspiciousElements = document.querySelectorAll('.clickable');
let selectedElements = [];

suspiciousElements.forEach(element => {
    element.addEventListener('click', function() {
        this.classList.toggle('selected');
        
        const type = this.getAttribute('data-type');
        if (selectedElements.includes(type)) {
            selectedElements = selectedElements.filter(t => t !== type);
        } else {
            selectedElements.push(type);
        }
    });
});

function checkPhishing() {
    const resultDiv = document.getElementById('phishing-result');
    const expectedTypes = ['fake-sender', 'urgent-subject', 'threat', 'fake-link', 'sensitive-info'];
    
    // Reveal all suspicious elements
    suspiciousElements.forEach(element => {
        element.classList.add('revealed');
    });
    
    // Calculate score
    let correct = 0;
    expectedTypes.forEach(type => {
        if (selectedElements.includes(type)) correct++;
    });
    
    let html = '<h4>📋 Results:</h4>';
    html += `<p>You identified <strong>${correct}</strong> out of <strong>${expectedTypes.length}</strong> suspicious elements!</p>`;
    html += '<ul>';
    html += '<li><strong>Fake Sender:</strong> "amaz0n-support.com" - Note the "0" instead of "o"</li>';
    html += '<li><strong>Urgent Subject:</strong> Creates panic to make you act quickly</li>';
    html += '<li><strong>Threat:</strong> "Account suspended" - Common scare tactic</li>';
    html += '<li><strong>Fake Link:</strong> ".tk" domain and "amaz0n" typo</li>';
    html += '<li><strong>Sensitive Info:</strong> Legitimate companies never ask for credit card via email</li>';
    html += '</ul>';
    html += '<p><strong>Key Lesson:</strong> Always verify sender addresses, don\'t click suspicious links, and never share sensitive info via email!</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'lab-result info';
}

function resetPhishing() {
    selectedElements = [];
    suspiciousElements.forEach(element => {
        element.classList.remove('selected', 'revealed');
    });
    document.getElementById('phishing-result').innerHTML = '';
    document.getElementById('phishing-result').className = 'lab-result';
}

// Lab 2: Password Strength Tester
function toggleLabPassword() {
    const input = document.getElementById('password-input');
    const toggle = document.querySelector('#lab-2 .toggle-password');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🔒';
    } else {
        input.type = 'password';
        toggle.textContent = '👁️';
    }
}

function checkPassword() {
    const password = document.getElementById('password-input').value;
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    const suggestionsDiv = document.getElementById('password-suggestions');
    
    // Reset criteria
    const criteria = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };
    
    // Update criteria display
    updateCriteria('criteria-length', criteria.length);
    updateCriteria('criteria-uppercase', criteria.uppercase);
    updateCriteria('criteria-lowercase', criteria.lowercase);
    updateCriteria('criteria-number', criteria.number);
    updateCriteria('criteria-special', criteria.special);
    
    // Calculate strength
    const score = Object.values(criteria).filter(Boolean).length;
    
    // Reset classes
    strengthFill.className = 'strength-fill';
    strengthText.className = 'strength-text';
    
    if (password.length === 0) {
        strengthFill.style.width = '0%';
        strengthText.textContent = 'Enter a password';
        strengthText.className = 'strength-text';
        suggestionsDiv.innerHTML = '';
    } else if (score <= 2) {
        strengthFill.classList.add('weak');
        strengthText.textContent = 'Weak Password';
        strengthText.classList.add('weak');
        showSuggestions('weak', criteria);
    } else if (score <= 3) {
        strengthFill.classList.add('medium');
        strengthText.textContent = 'Medium Password';
        strengthText.classList.add('medium');
        showSuggestions('medium', criteria);
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = 'Strong Password';
        strengthText.classList.add('strong');
        showSuggestions('strong', criteria);
    }
}

function updateCriteria(id, met) {
    const element = document.getElementById(id);
    if (met) {
        element.classList.add('met');
    } else {
        element.classList.remove('met');
    }
}

function showSuggestions(strength, criteria) {
    const suggestionsDiv = document.getElementById('password-suggestions');
    let html = '<h4>💡 Suggestions:</h4>';
    
    if (strength === 'weak') {
        html += '<p class="unsafe">Your password is weak. Here\'s how to improve it:</p>';
        html += '<ul>';
        if (!criteria.length) html += '<li>Use at least 8 characters</li>';
        if (!criteria.uppercase) html += '<li>Add uppercase letters (A-Z)</li>';
        if (!criteria.lowercase) html += '<li>Add lowercase letters (a-z)</li>';
        if (!criteria.number) html += '<li>Add numbers (0-9)</li>';
        if (!criteria.special) html += '<li>Add special characters (!@#$%^&*)</li>';
        html += '</ul>';
    } else if (strength === 'medium') {
        html += '<p class="warning">Your password is decent but could be stronger:</p>';
        html += '<ul>';
        if (!criteria.length) html += '<li>Use at least 8 characters</li>';
        if (!criteria.special) html += '<li>Add special characters for extra security</li>';
        html += '</ul>';
    } else {
        html += '<p class="safe">✅ Great password! It meets all security criteria.</p>';
    }
    
    suggestionsDiv.innerHTML = html;
    suggestionsDiv.className = 'lab-result';
}

// Lab 3: URL Safety Checker
function checkURL() {
    const urlInput = document.getElementById('url-input').value.trim();
    const resultDiv = document.getElementById('url-result');
    
    if (!urlInput) {
        resultDiv.innerHTML = '<p class="warning">⚠️ Please enter a URL to check.</p>';
        resultDiv.className = 'lab-result';
        return;
    }
    
    let url;
    try {
        url = new URL(urlInput.startsWith('http') ? urlInput : 'https://' + urlInput);
    } catch (e) {
        resultDiv.innerHTML = '<p class="unsafe">❌ Invalid URL format. Please enter a valid URL.</p>';
        resultDiv.className = 'lab-result error';
        return;
    }
    
    const issues = [];
    const warnings = [];
    
    // Check for HTTP instead of HTTPS
    if (url.protocol === 'http:') {
        issues.push('The URL uses HTTP instead of HTTPS (not secure)');
    }
    
    // Check for suspicious TLDs
    const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.work'];
    const tld = '.' + url.hostname.split('.').pop();
    if (suspiciousTLDs.includes(tld)) {
        issues.push(`Suspicious domain extension "${tld}" commonly used by scammers`);
    }
    
    // Check for typosquatting (common targets)
    const commonBrands = ['amazon', 'google', 'facebook', 'apple', 'microsoft', 'paypal', 'netflix', 'bank'];
    const hostname = url.hostname.toLowerCase();
    commonBrands.forEach(brand => {
        if (hostname.includes(brand) && !hostname.endsWith(brand + '.com') && !hostname.endsWith(brand + '.org')) {
            warnings.push(`Possible typosquatting: "${brand}" in domain`);
        }
    });
    
    // Check for IP address
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(url.hostname)) {
        warnings.push('URL uses an IP address instead of a domain name');
    }
    
    // Check for long random strings
    const pathParts = url.pathname.split('/').filter(p => p.length > 20);
    if (pathParts.length > 0 || url.hostname.length > 30) {
        warnings.push('Unusually long hostname or path (possible random generated URL)');
    }
    
    // Check for excessive subdomains
    const subdomains = url.hostname.split('.').length;
    if (subdomains > 4) {
        warnings.push('Excessive subdomains - may be attempting to disguise the real domain');
    }
    
    // Check for suspicious patterns in hostname
    if (/[0-9]{4,}/.test(url.hostname)) {
        warnings.push('Contains long number sequences (common in scam URLs)');
    }
    
    // Display results
    let html = '<h4>🔍 Analysis Results:</h4>';
    html += `<p><strong>URL:</strong> ${url.href}</p>`;
    
    if (issues.length === 0 && warnings.length === 0) {
        html += '<p class="safe">✅ This URL appears to be safe!</p>';
        resultDiv.className = 'lab-result success';
    } else {
        if (issues.length > 0) {
            html += '<p class="unsafe">⚠️ <strong>Security Issues Found:</strong></p>';
            html += '<ul>';
            issues.forEach(issue => {
                html += `<li class="unsafe">${issue}</li>`;
            });
            html += '</ul>';
            resultDiv.className = 'lab-result error';
        }
        
        if (warnings.length > 0) {
            html += '<p class="warning">⚡ <strong>Warnings:</strong></p>';
            html += '<ul>';
            warnings.forEach(warning => {
                html += `<li class="warning">${warning}</li>`;
            });
            html += '</ul>';
            if (resultDiv.className === 'lab-result') {
                resultDiv.className = 'lab-result';
            }
        }
    }
    
    resultDiv.innerHTML = html;
}

// Tab switching function
function showLab(labNumber) {
    // Hide all labs
    document.querySelectorAll('.lab-content').forEach(lab => {
        lab.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.lab-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected lab
    document.getElementById('lab-' + labNumber).classList.add('active');
    
    // Add active class to clicked tab
    const tabs = document.querySelectorAll('.lab-tab');
    tabs[labNumber - 1].classList.add('active');
}

// Allow pressing Enter in URL input
document.getElementById('url-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkURL();
    }
});

// ==================== Lab Completion Tracking ====================
// Mark labs as complete when user finishes them
function markLabComplete(labId) {
    const LAB_COMPLETION_KEY = 'cyberLabCompletions';
    const completions = getLabCompletions();
    if (!completions.includes(labId)) {
        completions.push(labId);
        localStorage.setItem(LAB_COMPLETION_KEY, JSON.stringify(completions));
    }
}

function getLabCompletions() {
    const LAB_COMPLETION_KEY = 'cyberLabCompletions';
    const data = localStorage.getItem(LAB_COMPLETION_KEY);
    return data ? JSON.parse(data) : [];
}

// Mark Lab 1 as complete when user checks answers
const originalCheckPhishing = checkPhishing;
checkPhishing = function() {
    originalCheckPhishing();
    markLabComplete('phishing-detector');
};

// Mark Lab 2 as complete when user tests a strong password
const originalCheckPassword = checkPassword;
checkPassword = function() {
    originalCheckPassword();
    const password = document.getElementById('password-input').value;
    const hasAll = password.length >= 8 && /[A-Z]/.test(password) && 
                   /[a-z]/.test(password) && /[0-9]/.test(password) && 
                   /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    if (hasAll && password.length > 0) {
        markLabComplete('password-tester');
    }
};

// Mark Lab 3 as complete when user checks a URL
const originalCheckURL = checkURL;
checkURL = function() {
    originalCheckURL();
    const urlInput = document.getElementById('url-input').value.trim();
    if (urlInput.length > 0) {
        markLabComplete('url-safety-checker');
    }
};

