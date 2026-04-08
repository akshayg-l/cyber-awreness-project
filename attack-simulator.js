
/* ============================================================
   Cyber Attack Simulator - Interactive JavaScript
   ============================================================ */

// ============================================================
// Global Variables
// ============================================================
let emailClues = 0;
let loginClues = 0;
const maxClues = 5;

// ============================================================
// Tab Switching Function
// ============================================================

/**
 * Shows the selected simulation tab and hides others
 * @param {string} sim - The simulation name ('email', 'inbox', 'login', 'wifi', or 'url')
 */
function openSim(sim) {
    // Hide all simulation sections
    document.getElementById('email-sim').style.display = 'none';
    document.getElementById('inbox-sim').style.display = 'none';
    document.getElementById('login-sim').style.display = 'none';
    document.getElementById('wifi-sim').style.display = 'none';
    document.getElementById('url-sim').style.display = 'none';
    
    // Remove active class from all tabs
    document.querySelectorAll('.sim-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected simulation
    document.getElementById(sim + '-sim').style.display = 'block';
    
    // Add active class to clicked tab (find by onclick attribute)
    const tabs = document.querySelectorAll('.sim-tab');
    tabs.forEach(tab => {
        if (tab.getAttribute('onclick').includes(sim)) {
            tab.classList.add('active');
        }
    });
}

// ============================================================
// Clue Finding Function
// ============================================================

/**
 * Marks a suspicious element as found when clicked
 * @param {HTMLElement} element - The clicked element
 */
function findClue(element) {
    if (!element.classList.contains('clue-found')) {
        element.classList.add('clue-found');
        
        // Determine which simulation we're in
        if (element.closest('#email-sim')) {
            emailClues++;
        } else if (element.closest('#login-sim')) {
            loginClues++;
        }
    }
}

// ============================================================
// Email Phishing Simulation
// ============================================================

/**
 * Checks the user's answers for the email phishing simulation
 */
function checkEmail() {
    const resultDiv = document.getElementById('email-result');
    
    let html = '<h4>📋 Results:</h4>';
    
    if (emailClues >= 4) {
        html += '<p class="result-safe">✅ Excellent! You have strong phishing detection skills!</p>';
    } else if (emailClues >= 2) {
        html += '<p class="result-warning">⚡ Good effort! Keep learning to spot phishing emails.</p>';
    } else {
        html += '<p class="result-unsafe">❌ Keep practicing! Phishing emails can be tricky.</p>';
    }
    
    html += `<p>You identified <strong>${emailClues}</strong> out of <strong>${maxClues}</strong> suspicious elements!</p>`;
    
    html += '<ul>';
    html += '<li><strong>Fake Sender:</strong> "paypa1-support.com" - The number "1" replaces letter "l"</li>';
    html += '<li><strong>Urgent Subject:</strong> Creates panic to pressure quick action</li>';
    html += '<li><strong>Threat:</strong> "Account locked" - Common scare tactic</li>';
    html += '<li><strong>Fake Link:</strong> ".tk" domain + "paypa1" typo</li>';
    html += '<li><strong>Urgency:</strong> "Act now" - Pressure tactic to prevent thinking</li>';
    html += '</ul>';
    html += '<p><strong>💡 Key Lesson:</strong> Always verify sender addresses, check URLs carefully, and never click suspicious links!</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
}

/**
 * Resets the email phishing simulation
 */
function resetEmail() {
    emailClues = 0;
    document.querySelectorAll('#email-sim .clue').forEach(element => {
        element.classList.remove('clue-found');
    });
    document.getElementById('email-result').innerHTML = '';
    document.getElementById('email-result').className = 'sim-result';
}

// ============================================================
// Fake Email Inbox Simulator
// ============================================================

// Email data for the inbox simulator
const inboxEmails = [
    {
        id: 0,
        isPhishing: true,
        sender: "Paypal Security",
        senderEmail: "security@paypa1-support.com",
        subject: "⚠️ Urgent: Your account has been limited!",
        body: `<p>Dear Customer,</p>
               <p>We have noticed unusual activity on your account. Your account has been temporarily limited until you verify your information.</p>
               <p>Please click the link below to verify your account within 24 hours or your account will be permanently locked:</p>
               <p><a href="#">http://paypa1-secure.tk/verify</a></p>
               <p>Act now to avoid losing access to your funds!</p>
               <p>Sincerely,<br>Paypal Security Team</p>`,
        redFlags: ["Suspicious sender email (paypa1 instead of paypal)", "Creates urgency/panic", "Suspicious .tk domain", "Generic greeting"]
    },
    {
        id: 1,
        isPhishing: false,
        sender: "Amazon.com",
        senderEmail: "ship-confirm@amazon.com",
        subject: "Your order #123-4567890 has shipped",
        body: `<p>Hello,</p>
               <p>Your order has shipped! Here's what you ordered:</p>
               <ul>
                   <li>Wireless Mouse - $29.99</li>
               </ul>
               <p>Track your package: <a href="#">Track Package</a></p>
               <p>Thank you for shopping with us!</p>
               <p>Amazon.com</p>`,
        redFlags: []
    },
    {
        id: 2,
        isPhishing: true,
        sender: "Netflix Billing",
        senderEmail: "billing@netf1x-support.com",
        subject: "⚠️ Payment failed - Update now",
        body: `<p>Dear Member,</p>
               <p>We couldn't process your latest payment. Your Netflix service will be suspended in 24 hours.</p>
               <p>Update your payment method now: <a href="#">Update Payment</a></p>
               <p>If you don't act immediately, you'll lose access to all your favorite shows!</p>
               <p>Netflix Team</p>`,
        redFlags: ["Fake domain (netf1x instead of netflix)", "Creates urgency/fear", "Threatens service interruption", "Generic greeting"]
    },
    {
        id: 3,
        isPhishing: false,
        sender: "GitHub",
        senderEmail: "noreply@github.com",
        subject: "[GitHub] A new device has accessed your account",
        body: `<p>Hi there,</p>
               <p>We noticed a new sign-in to your GitHub account from:</p>
               <ul>
                   <li>Chrome on Windows</li>
                   <li>IP: 192.168.1.100</li>
                   <li>Location: San Francisco, CA</li>
               </ul>
               <p>If this was you, no action needed. If not, please secure your account immediately.</p>
               <p>GitHub Security</p>`,
        redFlags: []
    },
    {
        id: 4,
        isPhishing: true,
        sender: "Bank of America",
        senderEmail: "alert@bankofamer1ca-verify.com",
        subject: "🔴 Verify Your Identity Immediately",
        body: `<p>Dear Customer,</p>
               <p>We have detected suspicious activity on your account. Your account has been flagged for review.</p>
               <p>Please verify your identity immediately to avoid account closure: <a href="#">Verify Now</a></p>
               <p>Failure to verify within 12 hours will result in permanent account suspension.</p>
               <p>Bank of America Security Team</p>`,
        redFlags: ["Suspicious sender domain", "Creates extreme urgency", "Threatens account closure", "Suspicious link"]
    },
    {
        id: 5,
        isPhishing: false,
        sender: "LinkedIn",
        senderEmail: "notifications@linkedin.com",
        subject: "You appeared in 15 searches this week",
        body: `<p>Hi [Your Name],</p>
               <p>Your profile is getting noticed! You appeared in 15 searches this week.</p>
               <p>Top companies looking at your profile:</p>
               <ul>
                   <li>Google</li>
                   <li>Microsoft</li>
                   <li>Apple</li>
               </ul>
               <p><a href="#">See who's looking</a></p>
               <p>Best,<br>The LinkedIn Team</p>`,
        redFlags: []
    }
];

// Track user's selections
let userSelections = {};

// Open an email in the inbox
function openInboxEmail(emailId) {
    const email = inboxEmails[emailId];
    const detailView = document.getElementById('inbox-email-detail');
    const contentDiv = document.getElementById('inbox-email-content');
    
    // Build email content
    let html = `
        <div class="detail-sender">
            <strong>From:</strong> ${email.sender} <${email.senderEmail}>
        </div>
        <div class="detail-subject">
            <strong>Subject:</strong> ${email.subject}
        </div>
        <div class="detail-body">
            ${email.body}
        </div>
    `;
    
    contentDiv.innerHTML = html;
    detailView.style.display = 'block';
    
    // Store current email ID
    detailView.dataset.emailId = emailId;
}

// Close the email detail view
function closeInboxEmail() {
    document.getElementById('inbox-email-detail').style.display = 'none';
}

// Mark an email as phishing
function reportPhishing() {
    const detailView = document.getElementById('inbox-email-detail');
    const emailId = parseInt(detailView.dataset.emailId);
    
    userSelections[emailId] = 'phishing';
    
    // Visual feedback
    const emailItem = document.querySelector(`.email-item:nth-child(${emailId + 1})`);
    if (emailItem) {
        emailItem.classList.add('marked-phishing');
    }
    
    closeInboxEmail();
}

// Mark an email as safe
function markAsSafe() {
    const detailView = document.getElementById('inbox-email-detail');
    const emailId = parseInt(detailView.dataset.emailId);
    
    userSelections[emailId] = 'safe';
    
    // Visual feedback
    const emailItem = document.querySelector(`.email-item:nth-child(${emailId + 1})`);
    if (emailItem) {
        emailItem.classList.add('marked-safe');
    }
    
    closeInboxEmail();
}

// Check user's inbox analysis
function checkInbox() {
    const resultDiv = document.getElementById('inbox-result');
    
    let correct = 0;
    let total = inboxEmails.length;
    let feedback = '<h4>📬 Inbox Analysis Results:</h4>';
    
    inboxEmails.forEach((email, index) => {
        const userChoice = userSelections[index];
        const isCorrect = userChoice === (email.isPhishing ? 'phishing' : 'safe');
        
        if (isCorrect) {
            correct++;
        }
    });
    
    const percentage = Math.round((correct / total) * 100);
    
    if (percentage >= 80) {
        feedback += '<p class="result-safe">✅ Excellent! You have great phishing detection skills!</p>';
    } else if (percentage >= 50) {
        feedback += '<p class="result-warning">⚡ Good effort! Keep practicing to identify phishing emails.</p>';
    } else {
        feedback += '<p class="result-unsafe">❌ Keep learning! Phishing emails can be tricky to spot.</p>';
    }
    
    feedback += `<p>You correctly identified <strong>${correct}</strong> out of <strong>${total}</strong> emails!</p>`;
    
    feedback += '<h5>📋 Detailed Analysis:</h5><ul>';
    inboxEmails.forEach((email, index) => {
        const userChoice = userSelections[index];
        const isCorrect = userChoice === (email.isPhishing ? 'phishing' : 'safe');
        
        if (email.isPhishing) {
            feedback += `<li><strong>Email ${index + 1}:</strong> ${isCorrect ? '✅' : '❌'} PHISHING - ${email.redFlags.join(', ')}</li>`;
        } else {
            feedback += `<li><strong>Email ${index + 1}:</strong> ${isCorrect ? '✅' : '❌'} SAFE - Legitimate email from ${email.sender}</li>`;
        }
    });
    feedback += '</ul>';
    
    feedback += '<p><strong>💡 Key Takeaway:</strong> Always verify sender addresses, look for urgency, and check URLs before clicking!</p>';
    
    resultDiv.innerHTML = feedback;
    resultDiv.className = 'sim-result show';
    
    // Track completion for cyber score
    markAttackSimComplete('inbox', percentage);
}

// Reset the inbox
function resetInbox() {
    userSelections = {};
    
    // Remove all visual markers
    document.querySelectorAll('.email-item').forEach(item => {
        item.classList.remove('marked-phishing', 'marked-safe');
    });
    
    document.getElementById('inbox-result').innerHTML = '';
    document.getElementById('inbox-result').className = 'sim-result';
}

// ============================================================
// Fake Login Page Simulation
// ============================================================

/**
 * Checks the user's answers for the fake login page simulation
 */
function checkLogin() {
    const resultDiv = document.getElementById('login-result');
    
    let html = '<h4>🔍 Analysis:</h4>';
    
    if (loginClues >= 3) {
        html += '<p class="result-safe">✅ Correct! You correctly identified this as a FAKE login page.</p>';
        html += '<p>Great job! You spotted the following red flags:</p>';
    } else {
        html += '<p class="result-unsafe">❌ Incorrect. This is actually a FAKE login page!</p>';
        html += '<p>Here are the red flags you missed:</p>';
    }
    
    html += '<ul>';
    html += '<li><strong>Suspicious URL:</strong> "facebook-login-security.xyz" is not the real Facebook domain</li>';
    html += '<li><strong>Unusual TLD:</strong> ".xyz" is a domain often used by scammers</li>';
    html += '<li><strong>HTTP not HTTPS:</strong> The URL starts with "http://" instead of "https://"</li>';
    html += '<li><strong>Excessive Subdomains:</strong> "facebook-login-security" tries to impersonate Facebook</li>';
    html += '<li><strong>Generic Design:</strong> Real Facebook has specific security features</li>';
    html += '</ul>';
    html += '<p><strong>💡 Key Lesson:</strong> Always check the URL in your browser bar before logging in. The real Facebook is at "facebook.com" or "www.facebook.com".</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
}

/**
 * Resets the fake login page simulation
 */
function resetLogin() {
    loginClues = 0;
    document.querySelectorAll('#login-sim .clue').forEach(element => {
        element.classList.remove('clue-found');
    });
    document.getElementById('login-result').innerHTML = '';
    document.getElementById('login-result').className = 'sim-result';
}

// ============================================================
// URL Safety Checker Simulation
// ============================================================

/**
 * Analyzes the user's input URL for suspicious patterns
 */
function checkURL() {
    const urlInput = document.getElementById('url-input').value.trim();
    const resultDiv = document.getElementById('url-result');
    
    // Check if URL is provided
    if (!urlInput) {
        resultDiv.innerHTML = '<p class="result-warning">⚠️ Please enter a URL to analyze.</p>';
        resultDiv.className = 'sim-result show';
        return;
    }
    
    // Add protocol if missing for proper URL parsing
    let url;
    try {
        url = new URL(urlInput.startsWith('http') ? urlInput : 'https://' + urlInput);
    } catch (e) {
        resultDiv.innerHTML = '<p class="result-unsafe">❌ Invalid URL format. Please enter a valid URL.</p>';
        resultDiv.className = 'sim-result show';
        return;
    }
    
    // Arrays to store detected issues and warnings
    const issues = [];
    const warnings = [];
    
    // Check 1: HTTP vs HTTPS
    if (url.protocol === 'http:') {
        issues.push('URL uses HTTP instead of HTTPS (not encrypted)');
    }
    
    // Check 2: Suspicious TLDs
    const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top', '.work', '.click', '.link'];
    const tld = '.' + url.hostname.split('.').pop().toLowerCase();
    if (suspiciousTLDs.includes(tld)) {
        issues.push('Suspicious domain extension "' + tld + '" - commonly used by scammers');
    }
    
    // Check 3: Typosquatting
    const commonBrands = ['amazon', 'google', 'facebook', 'apple', 'microsoft', 'paypal', 'netflix', 'bank', 'instagram', 'twitter'];
    const hostname = url.hostname.toLowerCase();
    commonBrands.forEach(brand => {
        if (hostname.includes(brand) && !hostname.endsWith(brand + '.com') && !hostname.endsWith(brand + '.org') && !hostname.endsWith(brand + '.net')) {
            warnings.push('Possible typosquatting: "' + brand + '" in domain (fake site)');
        }
    });
    
    // Check 4: IP Address
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(url.hostname)) {
        warnings.push('URL uses an IP address instead of a domain name');
    }
    
    // Check 5: Long hostname
    if (url.hostname.length > 30) {
        warnings.push('Unusually long hostname (possible randomly generated scam URL)');
    }
    
    // Check 6: Excessive subdomains
    const subdomainCount = url.hostname.split('.').length;
    if (subdomainCount > 4) {
        warnings.push('Excessive subdomains - may be trying to disguise the real domain');
    }
    
    // Check 7: Numbers in domain
    if (/[0-9]{4,}/.test(url.hostname)) {
        warnings.push('Contains long number sequences (common in scam URLs)');
    }
    
    // Display Results
    let html = '<h4>🔍 Analysis Results:</h4>';
    html += '<p><strong>Analyzed URL:</strong> ' + escapeHtml(url.href) + '</p>';
    
    if (issues.length === 0 && warnings.length === 0) {
        html += '<p class="result-safe">✅ This URL appears to be SAFE!</p>';
        html += '<p>No obvious suspicious patterns detected. However, always stay vigilant online.</p>';
        resultDiv.className = 'sim-result show';
    } else {
        if (issues.length > 0) {
            html += '<p class="result-unsafe">⚠️ <strong>Security Issues Found:</strong></p>';
            html += '<ul>';
            issues.forEach(issue => {
                html += '<li class="result-unsafe">' + issue + '</li>';
            });
            html += '</ul>';
        }
        
        if (warnings.length > 0) {
            html += '<p class="result-warning"><strong>Warnings:</strong></p>';
            html += '<ul>';
            warnings.forEach(warning => {
                html += '<li class="result-warning">' + warning + '</li>';
            });
            html += '</ul>';
        }
        
        html += '<p><strong>💡 Tips:</strong></p>';
        html += '<ul>';
        html += '<li>Always check the main domain (e.g., "amazon.com")</li>';
        html += '<li>Look for HTTPS in the URL</li>';
        html += '<li>Be cautious of urgent or threatening messages</li>';
        html += '<li>When in doubt, navigate directly to the website</li>';
        html += '</ul>';
    }
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
}

/**
 * Escapes HTML to prevent XSS
 * @param {string} text - The text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================
// Allow pressing Enter in URL input
// ============================================================
document.getElementById('url-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkURL();
    }
});

// ============================================================
// WiFi Security Simulation
// ============================================================

/**
 * Switches between WiFi scenarios
 * @param {string} scenario - The scenario name ('network', 'password', 'mitm', 'packet')
 */
function openWifiScenario(scenario) {
    // Hide all WiFi scenarios
    document.getElementById('wifi-network').style.display = 'none';
    document.getElementById('wifi-password').style.display = 'none';
    document.getElementById('wifi-mitm').style.display = 'none';
    document.getElementById('wifi-packet').style.display = 'none';
    
    // Remove active class from all scenario buttons
    document.querySelectorAll('.scenario-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected scenario
    document.getElementById('wifi-' + scenario).style.display = 'block';
    
    // Add active class to clicked button
    const buttons = document.querySelectorAll('.scenario-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(scenario)) {
            btn.classList.add('active');
        }
    });
}

// Network Scanner Functions
let mitmInterval = null;
let packetInterval = null;

/**
 * Analyzes a selected network
 * @param {string} type - Network type ('free', 'fake', 'official', 'mobile')
 * @param {HTMLElement} element - The clicked element
 */
function analyzeNetwork(type, element) {
    const resultDiv = document.getElementById('network-analysis');
    
    // Remove selected class from all cards
    document.querySelectorAll('.wifi-network-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    element.classList.add('selected');
    
    let html = '<h4>🔍 Network Analysis:</h4>';
    
    switch(type) {
        case 'free':
            html += '<p class="result-unsafe">⚠️ <strong>DANGEROUS!</strong> This is an open network with no encryption.</p>';
            html += '<ul>';
            html += '<li>No password required to connect</li>';
            html += '<li>All data is sent in plain text</li>';
            html += '<li>Could be a fake hotspot (Evil Twin)</li>';
            html += '<li>Avoid sensitive activities</li>';
            html += '</ul>';
            break;
        case 'fake':
            html += '<p class="result-warning">⚡ <strong>SUSPICIOUS!</strong> This could be a fake network.</p>';
            html += '<ul>';
            html += '<li>Unusually strong signal (100%)</li>';
            html += '<li>Generic name "Starbucks_WiFi_Free"</li>';
            html += '<li>Could be an attacker\'s Evil Twin</li>';
            html += '<li>WPA2 password might be shared</li>';
            html += '</ul>';
            break;
        case 'official':
            html += '<p class="result-safe">✅ <strong>SAFE!</strong> This appears to be the official network.</p>';
            html += '<ul>';
            html += '<li>WPA3 encryption (most secure)</li>';
            html += '<li>Official network name</li>';
            html += '<li>Reasonable signal strength</li>';
            html += '<li>Ask staff for the password</li>';
            html += '</ul>';
            break;
        case 'mobile':
            html += '<p class="result-safe">✅ <strong>SAFE!</strong> Your personal mobile hotspot.</p>';
            html += '<ul>';
            html += '<li>Your own cellular data</li>';
            html += '<li>Encrypted connection</li>';
            html += '<li>Most secure option</li>';
            html += '<li>Uses WPA3 security</li>';
            html += '</ul>';
            break;
    }
    
    html += '<p><strong>💡 Recommendation:</strong> Always ask staff for the official network name and password.</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
}

/**
 * Checks user's password challenge choice
 * @param {string} choice - User's choice ('correct', 'wrong1', 'wrong2', 'wrong3')
 */
function checkPasswordChoice(choice) {
    const resultDiv = document.getElementById('password-result');
    
    // Highlight selected option
    document.querySelectorAll('.password-option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'wrong');
    });
    
    const selectedOpt = event.currentTarget;
    
    let html = '<h4>🔐 Analysis:</h4>';
    
    if (choice === 'correct') {
        selectedOpt.classList.add('correct');
        html += '<p class="result-safe">✅ <strong>CORRECT!</strong> This is the safest choice.</p>';
        html += '<p>By asking staff for the official network, you ensure you\'re connecting to the legitimate business network.</p>';
    } else {
        selectedOpt.classList.add('wrong');
        html += '<p class="result-unsafe">❌ <strong>NOT RECOMMENDED!</strong></p>';
        
        if (choice === 'wrong1') {
            html += '<p>Open networks with no password are dangerous. All your data can be intercepted!</p>';
        } else if (choice === 'wrong2') {
            html += '<p>Shared passwords like "coffee123" are easily guessable. Attackers know these common passwords!</p>';
        } else if (choice === 'wrong3') {
            html += '<p>Generic passwords like "welcome" are commonly used by attackers to create fake hotspots!</p>';
        }
    }
    
    html += '<p><strong>💡 Key Lesson:</strong> Always verify the network with staff. Official networks have unique, staff-provided passwords.</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
}

// MITM Attack Functions
/**
 * Starts the MITM attack simulation
 */
function startMitmAttack() {
    const connectBtn = document.querySelector('.connect-btn');
    const disconnectBtn = document.querySelector('.danger-btn');
    const packetsDiv = document.getElementById('captured-packets');
    const resultDiv = document.getElementById('mitm-result');
    
    // Update button states
    connectBtn.disabled = true;
    disconnectBtn.disabled = false;
    
    // Sample data that can be captured
    const sampleData = [
        '🌐 GET /login - Amazon session',
        '📧 Email: john@email.com',
        '🔑 Password: "myPass123" (HTTP)',
        '💳 Card: **** **** **** 4242',
        '📱 IMEI: 123456789012345',
        '💬 Chat message captured',
        '📍 Location data leaked',
        '🔐 Session token: abc123xyz'
    ];
    
    let count = 0;
    packetsDiv.innerHTML = '';
    
    // Start capturing packets
    mitmInterval = setInterval(() => {
        if (count < sampleData.length) {
            const packet = document.createElement('div');
            packet.className = 'packet captured';
            packet.innerHTML = `<span class="packet-time">${new Date().toLocaleTimeString()}</span> ${sampleData[count]}`;
            packetsDiv.insertBefore(packet, packetsDiv.firstChild);
            count++;
        } else {
            // Loop through data
            count = 0;
        }
    }, 1500);
    
    // Show initial result
    resultDiv.innerHTML = '<p class="result-warning">⚡ Connected to "Free_Cafe_WiFi" - All traffic is being monitored!</p>';
    resultDiv.className = 'sim-result show';
}

/**
 * Stops the MITM attack simulation
 */
function stopMitmAttack() {
    const connectBtn = document.querySelector('.connect-btn');
    const disconnectBtn = document.querySelector('.danger-btn');
    const packetsDiv = document.getElementById('captured-packets');
    const resultDiv = document.getElementById('mitm-result');
    
    // Stop interval
    if (mitmInterval) {
        clearInterval(mitmInterval);
        mitmInterval = null;
    }
    
    // Update button states
    connectBtn.disabled = false;
    disconnectBtn.disabled = true;
    
    // Show final result
    resultDiv.innerHTML = '<h4>🛑 Disconnected!</h4>';
    resultDiv.innerHTML += '<p class="result-safe">You\'ve disconnected from the dangerous network.</p>';
    resultDiv.innerHTML += '<p><strong>💡 Remember:</strong> Using public WiFi without protection exposes all your data to attackers!</p>';
    resultDiv.className = 'sim-result show';
    
    packetsDiv.innerHTML = '<div class="packet waiting">Waiting for connection...</div>';
}

// Packet Sniffing Demo Functions
/**
 * Starts the packet sniffing demo
 */
function startPacketDemo() {
    const monitorDiv = document.getElementById('packet-monitor');
    const resultDiv = document.getElementById('packet-result');
    
    const samplePackets = [
        { type: 'http', content: 'POST /login data=user@email.com&pass=secret123' },
        { type: 'email', content: 'FROM: boss@company.com - Meeting at 3pm' },
        { type: 'browse', content: 'GET /bank/balance - Account inquiry' },
        { type: 'cookie', content: 'SESSIONID=abc123def456; admin=true' },
        { type: 'file', content: 'FILE: confidential_report.pdf' }
    ];
    
    let count = 0;
    monitorDiv.innerHTML = '';
    
    packetInterval = setInterval(() => {
        if (count < samplePackets.length * 2) {
            const packet = samplePackets[count % samplePackets.length];
            const line = document.createElement('div');
            line.className = 'packet-line captured';
            line.innerHTML = `<span class="packet-type">[${packet.type.toUpperCase()}]</span> ${packet.content}`;
            monitorDiv.insertBefore(line, monitorDiv.firstChild);
            count++;
        }
    }, 1200);
    
    resultDiv.innerHTML = '<p class="result-warning">⚡ Demo running - Watch what attackers can see!</p>';
    resultDiv.className = 'sim-result show';
}

/**
 * Stops the packet sniffing demo
 */
function stopPacketDemo() {
    const monitorDiv = document.getElementById('packet-monitor');
    const resultDiv = document.getElementById('packet-result');
    
    if (packetInterval) {
        clearInterval(packetInterval);
        packetInterval = null;
    }
    
    resultDiv.innerHTML = '<h4>⏹️ Demo Stopped</h4>';
    resultDiv.innerHTML += '<p>This demo shows why you should never use public WiFi for sensitive activities without a VPN!</p>';
    resultDiv.className = 'sim-result show';
    
    monitorDiv.innerHTML = '<div class="packet-line waiting">Waiting for network activity...</div>';
}

/**
 * Simulates using a VPN for secure connection
 */
function useVPN() {
    const monitorDiv = document.getElementById('packet-monitor');
    const resultDiv = document.getElementById('packet-result');
    
    // Stop any running demo
    if (packetInterval) {
        clearInterval(packetInterval);
        packetInterval = null;
    }
    
    // Show VPN protected packets
    monitorDiv.innerHTML = '';
    
    const vpnPackets = [
        { content: '🔒 [VPN] Encrypted tunnel established' },
        { content: '🔐 [VPN] Data encrypted with AES-256' },
        { content: '🛡️ [VPN] IP address hidden' },
        { content: '✅ [VPN] All traffic now secure!' }
    ];
    
    vpnPackets.forEach((packet, index) => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = 'packet-line secure';
            line.innerHTML = packet.content;
            monitorDiv.insertBefore(line, monitorDiv.firstChild);
        }, index * 800);
    });
    
    resultDiv.innerHTML = '<h4>🛡️ VPN Enabled!</h4>';
    resultDiv.innerHTML += '<p class="result-safe">✅ Your connection is now encrypted!</p>';
    resultDiv.innerHTML += '<ul>';
    resultDiv.innerHTML += '<li>All data is encrypted end-to-end</li>';
    resultDiv.innerHTML += '<li>Your real IP address is hidden</li>';
    resultDiv.innerHTML += '<li>Attackers cannot see your traffic</li>';
    resultDiv.innerHTML += '<li>Using a VPN is the safest way to use public WiFi</li>';
    resultDiv.innerHTML += '</ul>';
    resultDiv.className = 'sim-result show';
}

/**
 * Checks the user's WiFi network selection (legacy function)
 * @param {string} type - 'good' for safe, 'bad' for suspicious
 */
function checkWifi(type) {
    const resultDiv = document.getElementById('wifi-result');
    
    let html = '<h4>🔍 Analysis:</h4>';
    let score = 0;
    
    if (type === 'good') {
        html += '<p class="result-safe">✅ Correct! This is the safest WiFi network.</p>';
        html += '<p>CafeOfficial_WiFi is the official network provided by the cafe. It\'s secured with proper encryption.</p>';
        score = 100;
    } else {
        html += '<p class="result-unsafe">⚠️ Warning! This could be a fake WiFi network used in an Evil Twin attack.</p>';
    }
    
    html += '<ul>';
    html += '<li><strong>Free_Cafe_WiFi:</strong> Could be a fake network set up by attackers</li>';
    html += '<li><strong>CoffeeShop_Guest_5G:</strong> Generic name - could be impersonating real network</li>';
    html += '<li><strong>CafeOfficial_WiFi 🔒:</strong> Official network - usually the safest option</li>';
    html += '<li><strong>Free_Public_WiFi:</strong> Unsecured and commonly used by hackers</li>';
    html += '</ul>';
    
    html += '<p><strong>💡 Key Lesson:</strong> Public WiFi networks can be dangerous! Always verify the network name with staff, avoid sensitive transactions on public WiFi, and use a VPN for extra security.</p>';
    
    resultDiv.innerHTML = html;
    resultDiv.className = 'sim-result show';
    
    // Track completion for cyber score
    markAttackSimComplete('wifi', score);
}

// ============================================================
// Cyber Score System Integration
// ============================================================

const ATTACK_SIM_COMPLETION_KEY = 'cyberAttackSimCompletions';

/**
 * Mark an attack simulator section as completed
 */
function markAttackSimComplete(simType, score) {
    const completions = getAttackSimCompletions();
    
    const existingIndex = completions.findIndex(c => c.type === simType);
    
    if (existingIndex >= 0) {
        if (score > completions[existingIndex].score) {
            completions[existingIndex].score = score;
            completions[existingIndex].date = new Date().toISOString();
        }
    } else {
        completions.push({
            type: simType,
            score: score,
            date: new Date().toISOString()
        });
    }
    
    localStorage.setItem(ATTACK_SIM_COMPLETION_KEY, JSON.stringify(completions));
    
    // Also mark as lab completion for overall score
    if (typeof markLabComplete === 'function') {
        markLabComplete('attack-sim-' + simType);
    }
    
    return completions.length;
}

function getAttackSimCompletions() {
    const data = localStorage.getItem(ATTACK_SIM_COMPLETION_KEY);
    return data ? JSON.parse(data) : [];
}

function getAttackSimStats() {
    const completions = getAttackSimCompletions();
    const totalSims = 5; // email, inbox, login, wifi, url
    const completedCount = completions.length;
    const totalScore = completions.reduce((sum, c) => sum + c.score, 0);
    const avgScore = completedCount > 0 ? Math.round(totalScore / completedCount) : 0;
    
    return {
        completed: completedCount,
        total: totalSims,
        average: avgScore,
        completions: completions
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayAttackSimStats();
});

function displayAttackSimStats() {
    const statsContainer = document.getElementById('attack-sim-stats');
    if (!statsContainer) return;
    
    const stats = getAttackSimStats();
    
    let html = `
        <div class="sim-stats-bar">
            <div class="sim-stat">
                <span class="stat-value">${stats.completed}/${stats.total}</span>
                <span class="stat-label">Completed</span>
            </div>
            <div class="sim-stat">
                <span class="stat-value">${stats.average}%</span>
                <span class="stat-label">Average Score</span>
            </div>
        </div>
    `;
    
    statsContainer.innerHTML = html;
}


