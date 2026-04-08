// ==================== QUIZ SEGMENTS DATA ====================
// Each segment has 10 questions with 4 options, correct answer index, and explanation

// Original General Awareness Questions
const quizQuestions = [
    {
        question: "What is phishing?",
        options: [
            "A type of malware that encrypts files",
            "A social engineering attack using deceptive emails",
            "A method to strengthen passwords",
            "A safe browsing technique"
        ],
        correct: 1,
        explanation: "Phishing is a social engineering attack where attackers disguise as trustworthy entities to steal sensitive information like passwords, credit card numbers, and personal data."
    },
    {
        question: "Which of the following is a strong password?",
        options: [
            "password123",
            "12345678",
            "P@ssw0rd!2024",
            "admin"
        ],
        correct: 2,
        explanation: "A strong password should be long (12+ characters), use a mix of uppercase, lowercase, numbers, and special characters."
    },
    {
        question: "What does HTTPS stand for?",
        options: [
            "Hyper Text Transfer Protocol Secure",
            "High Tech Transfer Protocol System",
            "Home Transfer Protocol Secure",
            "Hyper Text Transmission Protocol Safe"
        ],
        correct: 0,
        explanation: "HTTPS (Hyper Text Transfer Protocol Secure) means the connection between your browser and the website is encrypted, protecting your data."
    },
    {
        question: "What is social engineering?",
        options: [
            "Building social networks",
            "Manipulating people into revealing confidential information",
            "Creating secure software",
            "Encrypting data"
        ],
        correct: 1,
        explanation: "Social engineering attacks exploit human psychology rather than technical vulnerabilities. Attackers manipulate people into divulging confidential information."
    },
    {
        question: "What should you do if you receive an email asking for your password?",
        options: [
            "Reply with your password",
            "Click the link to verify",
            "Delete the email and report it as phishing",
            "Forward it to friends"
        ],
        correct: 2,
        explanation: "Never share your password via email! Report suspicious emails as phishing and delete them immediately."
    },
    {
        question: "What is malware?",
        options: [
            "A type of firewall",
            "Malicious software designed to harm your computer",
            "A secure browser",
            "An antivirus program"
        ],
        correct: 1,
        explanation: "Malware (malicious software) is designed to damage, disrupt, or gain unauthorized access to computer systems."
    },
    {
        question: "What is two-factor authentication (2FA)?",
        options: [
            "Using two different passwords",
            "A security method requiring two forms of identification",
            "Logging in twice",
            "Having two email accounts"
        ],
        correct: 1,
        explanation: "Two-Factor Authentication (2FA) adds an extra layer of security by requiring two different forms of identification."
    },
    {
        question: "Which is a sign of a phishing website?",
        options: [
            "HTTPS in the URL",
            "Spell-checked content",
            "Typos and suspicious domain names",
            "Contact information provided"
        ],
        correct: 2,
        explanation: "Phishing websites often have typos, suspicious domain names, and other red flags. Always verify the URL carefully!"
    },
    {
        question: "What is ransomware?",
        options: [
            "Software that speeds up your computer",
            "Malware that encrypts files and demands payment",
            "A type of firewall",
            "An email client"
        ],
        correct: 1,
        explanation: "Ransomware is a type of malware that encrypts the victim's files and demands a ransom payment to restore access."
    },
    {
        question: "How often should you update your software?",
        options: [
            "Never",
            "Only when prompted",
            "Regularly, as updates become available",
            "Once a year"
        ],
        correct: 2,
        explanation: "Software updates often include security patches for newly discovered vulnerabilities. Always install updates promptly!"
    }
];

// Segment 1: Basic Awareness (Questions 1-10)
const basicAwarenessQuestions = [
    {
        question: "What is phishing?",
        options: [
            "A hacking software",
            "A cyber attack that tricks users into revealing sensitive information",
            "A type of antivirus",
            "A network firewall"
        ],
        correct: 1,
        explanation: "Phishing is a social engineering attack where attackers disguise as trustworthy entities to steal sensitive information like passwords, credit card numbers, and personal data."
    },
    {
        question: "What does HTTPS indicate?",
        options: [
            "The website is faster",
            "The website is encrypted and secure",
            "The website is free",
            "The website cannot be hacked"
        ],
        correct: 1,
        explanation: "HTTPS (Hyper Text Transfer Protocol Secure) means the connection between your browser and the website is encrypted, protecting your data from eavesdropping."
    },
    {
        question: "What is malware?",
        options: [
            "Malicious software",
            "Internet speed booster",
            "Web browser",
            "Encryption tool"
        ],
        correct: 0,
        explanation: "Malware (malicious software) is designed to damage, disrupt, or gain unauthorized access to computer systems. Examples include viruses, worms, and trojans."
    },
    {
        question: "Which password is strongest?",
        options: [
            "123456",
            "password",
            "Akshay@2026#Secure",
            "qwerty"
        ],
        correct: 2,
        explanation: "A strong password should be long (12+ characters), use a mix of uppercase, lowercase, numbers, and special characters. 'Akshay@2026#Secure' meets these criteria."
    },
    {
        question: "What is a firewall?",
        options: [
            "Software that protects networks by filtering traffic",
            "Antivirus software",
            "A password manager",
            "A web browser"
        ],
        correct: 0,
        explanation: "A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules."
    },
    {
        question: "What does VPN stand for?",
        options: [
            "Virtual Private Network",
            "Verified Public Network",
            "Virtual Password Network",
            "Variable Protection Network"
        ],
        correct: 0,
        explanation: "A VPN (Virtual Private Network) creates a secure, encrypted connection over a less secure network, protecting your data from eavesdropping."
    },
    {
        question: "What is ransomware?",
        options: [
            "Software that deletes files",
            "Software that encrypts files and demands payment",
            "Antivirus software",
            "A firewall"
        ],
        correct: 1,
        explanation: "Ransomware is a type of malware that encrypts the victim's files and demands a ransom payment to restore access. Never pay the ransom!"
    },
    {
        question: "What is social engineering?",
        options: [
            "Manipulating people to reveal confidential information",
            "Creating social media accounts",
            "Programming networks",
            "Firewall configuration"
        ],
        correct: 0,
        explanation: "Social engineering attacks exploit human psychology rather than technical vulnerabilities. Attackers manipulate people into divulging confidential information."
    },
    {
        question: "What is spyware?",
        options: [
            "Software that secretly monitors user activity",
            "Password manager",
            "Antivirus tool",
            "Firewall system"
        ],
        correct: 0,
        explanation: "Spyware is a type of malware that secretly monitors user activity, collects personal information, and sends it to third parties without consent."
    },
    {
        question: "What is a botnet?",
        options: [
            "A group of infected computers controlled by hackers",
            "Antivirus network",
            "Firewall group",
            "Secure network system"
        ],
        correct: 0,
        explanation: "A botnet is a network of compromised computers (bots/zombies) controlled remotely by attackers, often used for DDoS attacks, spam distribution, or cryptocurrency mining."
    }
];

// Segment 2: Intermediate Level (Questions 11-20)
const intermediateQuestions = [
    {
        question: "What does 2FA stand for?",
        options: [
            "Two-Factor Authentication",
            "Two Firewall Access",
            "Two File Authorization",
            "Two Fast Access"
        ],
        correct: 0,
        explanation: "Two-Factor Authentication (2FA) adds an extra layer of security by requiring two different forms of identification: something you know (password) and something you have (phone/code)."
    },
    {
        question: "What is brute force attack?",
        options: [
            "Guessing passwords repeatedly until correct",
            "Sending phishing emails",
            "Installing malware",
            "Blocking websites"
        ],
        correct: 0,
        explanation: "A brute force attack uses automated software to try many password combinations until finding the correct one. Use strong, unique passwords to protect against this."
    },
    {
        question: "What does DDoS stand for?",
        options: [
            "Distributed Denial of Service",
            "Data Download System",
            "Digital Defense Operation",
            "Dynamic Data Security"
        ],
        correct: 0,
        explanation: "DDoS (Distributed Denial of Service) attacks flood a target with traffic from multiple sources, making it unavailable to legitimate users."
    },
    {
        question: "What is a Trojan?",
        options: [
            "Malware disguised as legitimate software",
            "Antivirus program",
            "Firewall rule",
            "Encryption method"
        ],
        correct: 0,
        explanation: "A Trojan (Trojan Horse) appears to be legitimate software but contains malicious code. Unlike viruses, they don't replicate themselves."
    },
    {
        question: "What is an example of phishing?",
        options: [
            "Fake email asking for password",
            "Antivirus update",
            "Secure login page",
            "Password manager"
        ],
        correct: 0,
        explanation: "Phishing emails often appear to come from trusted sources (banks, tech companies) and ask you to click links or provide personal information. Always verify the sender!"
    },
    {
        question: "What is encryption?",
        options: [
            "Converting data into a secure coded format",
            "Deleting data",
            "Copying files",
            "Scanning networks"
        ],
        correct: 0,
        explanation: "Encryption converts data into a coded format that can only be read by someone with the decryption key. It's essential for protecting sensitive information."
    },
    {
        question: "What is a keylogger?",
        options: [
            "Malware that records keystrokes",
            "Antivirus scanner",
            "Password manager",
            "Firewall tool"
        ],
        correct: 0,
        explanation: "A keylogger is spyware that records every keystroke you make, potentially capturing passwords, credit card numbers, and other sensitive data."
    },
    {
        question: "What is identity theft?",
        options: [
            "Stealing someone's personal information for fraud",
            "Creating new accounts",
            "Email hacking",
            "Data backup"
        ],
        correct: 0,
        explanation: "Identity theft occurs when someone steals your personal information (SSN, bank details) to commit fraud or other crimes. Monitor your accounts regularly!"
    },
    {
        question: "What is patching?",
        options: [
            "Updating software to fix vulnerabilities",
            "Removing files",
            "Installing antivirus",
            "Changing passwords"
        ],
        correct: 0,
        explanation: "Patching updates software to fix security vulnerabilities and bugs. Always install updates promptly to protect against known exploits."
    },
    {
        question: "What is spam email?",
        options: [
            "Unwanted or unsolicited email messages",
            "Secure email",
            "Official email",
            "Encrypted email"
        ],
        correct: 0,
        explanation: "Spam emails are unsolicited messages, often for commercial purposes. They can contain phishing links or malware. Don't click links in suspicious emails!"
    }
];

// Segment 3: Advanced Cybersecurity (Questions 21-30)
const advancedQuestions = [
    {
        question: "What is a zero-day vulnerability?",
        options: [
            "A vulnerability unknown to developers but exploited by attackers",
            "Password failure",
            "Firewall error",
            "Server crash"
        ],
        correct: 0,
        explanation: "Zero-day vulnerabilities are security flaws unknown to the software vendor and have no patch available. They're highly valuable to attackers and extremely dangerous."
    },
    {
        question: "What is SQL Injection?",
        options: [
            "Injecting malicious SQL commands into a database query",
            "Network attack",
            "Email phishing",
            "Firewall bypass"
        ],
        correct: 0,
        explanation: "SQL Injection attacks insert malicious SQL code into application queries to access, modify, or delete database contents. Use parameterized queries to prevent this."
    },
    {
        question: "What is XSS (Cross-Site Scripting)?",
        options: [
            "Injecting malicious scripts into websites",
            "Password attack",
            "Malware infection",
            "Network scanning"
        ],
        correct: 0,
        explanation: "XSS attacks inject malicious scripts into web pages viewed by other users. This can steal session cookies, deface websites, or redirect users to malicious sites."
    },
    {
        question: "What is a digital certificate used for?",
        options: [
            "Verifying the identity of a website",
            "Increasing internet speed",
            "Storing passwords",
            "Blocking malware"
        ],
        correct: 0,
        explanation: "Digital certificates (SSL/TLS) verify a website's identity and enable encrypted connections. Always check for 'https://' and the lock icon!"
    },
    {
        question: "What is multi-factor authentication?",
        options: [
            "Using multiple methods to verify identity",
            "Multiple passwords",
            "Multiple firewalls",
            "Multiple networks"
        ],
        correct: 0,
        explanation: "MFA uses two or more verification methods: something you know (password), something you have (phone), and/or something you are (fingerprint)."
    },
    {
        question: "What is packet sniffing?",
        options: [
            "Monitoring network traffic",
            "Deleting files",
            "Encrypting data",
            "Blocking websites"
        ],
        correct: 0,
        explanation: "Packet sniffing captures network traffic to analyze data. Attackers use it to steal unencrypted data. Use HTTPS and VPNs to protect against this."
    },
    {
        question: "What is a Man-in-the-Middle attack?",
        options: [
            "Intercepting communication between two parties",
            "Email phishing",
            "Password cracking",
            "Firewall attack"
        ],
        correct: 0,
        explanation: "MITM attacks intercept communication between two parties to eavesdrop or alter messages. Public WiFi networks are common targets."
    },
    {
        question: "What is DNS spoofing?",
        options: [
            "Redirecting users to fake websites",
            "Deleting DNS servers",
            "Blocking internet",
            "Password theft"
        ],
        correct: 0,
        explanation: "DNS spoofing (DNS cache poisoning) redirects users to fraudulent websites by corrupting DNS records. Always verify website URLs carefully!"
    },
    {
        question: "What is an Evil Twin attack?",
        options: [
            "Fake WiFi network created to steal data",
            "Email attack",
            "Password attack",
            "Malware infection"
        ],
        correct: 0,
        explanation: "Evil Twin attacks create fake WiFi hotspots that look legitimate. When users connect, attackers can intercept their traffic. Use VPN on public WiFi!"
    },
    {
        question: "What is port scanning?",
        options: [
            "Checking open ports on a system",
            "Encrypting data",
            "Deleting files",
            "Creating networks"
        ],
        correct: 0,
        explanation: "Port scanning identifies open network ports on a system. Attackers use it to find vulnerabilities. Close unnecessary ports and use firewalls!"
    }
];

// Segment 4: Network Security (Questions 31-40)
const networkSecurityQuestions = [
    {
        question: "What should you do with suspicious links?",
        options: [
            "Click immediately",
            "Verify before clicking",
            "Share with friends",
            "Download them"
        ],
        correct: 1,
        explanation: "Always verify suspicious links by hovering over them to see the actual URL, or use a link checker tool. When in doubt, don't click!"
    },
    {
        question: "What is the safest way to store passwords?",
        options: [
            "Password manager",
            "Text file",
            "Browser notes",
            "Sticky notes"
        ],
        correct: 0,
        explanation: "Password managers securely store encrypted passwords, generate strong passwords, and auto-fill login forms. They're much safer than writing passwords down!"
    },
    {
        question: "Why should software updates be installed?",
        options: [
            "To fix security vulnerabilities",
            "To slow computers",
            "To delete files",
            "To change passwords"
        ],
        correct: 0,
        explanation: "Software updates often include security patches for newly discovered vulnerabilities. Delaying updates leaves your system exposed to attacks."
    },
    {
        question: "What is the safest WiFi practice?",
        options: [
            "Use VPN on public WiFi",
            "Share passwords publicly",
            "Connect automatically",
            "Disable encryption"
        ],
        correct: 0,
        explanation: "VPNs encrypt your internet traffic, making it unreadable to attackers on public WiFi. Always use VPN when connecting to public networks!"
    },
    {
        question: "What is data backup?",
        options: [
            "Creating copies of important data",
            "Deleting files",
            "Encrypting networks",
            "Changing passwords"
        ],
        correct: 0,
        explanation: "Regular backups protect against data loss from ransomware, hardware failure, or accidents. Follow the 3-2-1 rule: 3 copies, 2 media types, 1 offsite."
    },
    {
        question: "What should you do if your account is hacked?",
        options: [
            "Ignore it",
            "Change password immediately",
            "Delete device",
            "Turn off internet"
        ],
        correct: 1,
        explanation: "If hacked, immediately change your password, enable 2FA, check for unauthorized activity, and notify the service provider. Review connected apps too."
    },
    {
        question: "What is cyber hygiene?",
        options: [
            "Safe online security practices",
            "Internet cleaning software",
            "Network scanning",
            "Antivirus removal"
        ],
        correct: 0,
        explanation: "Cyber hygiene refers to regular practices that keep your digital devices and data secure: strong passwords, updates, backups, and safe browsing habits."
    },
    {
        question: "What is digital footprint?",
        options: [
            "Online trace of your activities",
            "Virus detection",
            "Password storage",
            "Firewall logs"
        ],
        correct: 0,
        explanation: "Your digital footprint includes all online activity traces: social media posts, browsing history, emails. Minimize it by using privacy settings and being careful what you share."
    },
    {
        question: "What is password reuse risk?",
        options: [
            "Multiple accounts can be hacked if one password leaks",
            "Faster login",
            "Easier access",
            "Stronger security"
        ],
        correct: 0,
        explanation: "Using the same password across accounts means if one gets breached, all accounts are vulnerable. Use unique passwords for each account, preferably with a password manager."
    },
    {
        question: "What is shoulder surfing?",
        options: [
            "Watching someone enter passwords",
            "Network attack",
            "Malware infection",
            "Email hacking"
        ],
        correct: 0,
        explanation: "Shoulder surfing is physically looking over someone's shoulder to see their password or screen. Use privacy screens and shield your screen in public places!"
    }
];

// Segment 5: Cybersecurity Best Practices (Questions 41-50)
const bestPracticesQuestions = [
    {
        question: "What is ethical hacking?",
        options: [
            "Testing systems to improve security",
            "Illegal hacking",
            "Email phishing",
            "Malware creation"
        ],
        correct: 0,
        explanation: "Ethical hacking (penetration testing) legally tests system vulnerabilities to improve security. They're authorized professionals who find weaknesses before attackers do."
    },
    {
        question: "What is penetration testing?",
        options: [
            "Simulating attacks to find vulnerabilities",
            "Deleting files",
            "Sending emails",
            "Blocking networks"
        ],
        correct: 0,
        explanation: "Penetration testing (pen testing) simulates cyber attacks to identify security weaknesses. It helps organizations fix vulnerabilities before malicious attackers exploit them."
    },
    {
        question: "What is cybersecurity?",
        options: [
            "Protecting systems and networks from attacks",
            "Internet browsing",
            "Email sending",
            "File storage"
        ],
        correct: 0,
        explanation: "Cybersecurity is the practice of protecting computers, networks, and data from digital attacks. It includes prevention, detection, and response to security incidents."
    },
    {
        question: "What is authentication?",
        options: [
            "Verifying user identity",
            "Deleting accounts",
            "Encrypting data",
            "Creating networks"
        ],
        correct: 0,
        explanation: "Authentication verifies that users are who they claim to be. Methods include passwords, biometrics, security tokens, and two-factor authentication."
    },
    {
        question: "What is authorization?",
        options: [
            "Granting access permissions",
            "Logging in",
            "Sending emails",
            "Creating passwords"
        ],
        correct: 0,
        explanation: "Authorization determines what resources users can access after authentication. It follows the principle of least privilege: give only the minimum access needed."
    },
    {
        question: "What is cyber attack?",
        options: [
            "Attempt to damage or access systems illegally",
            "Software update",
            "Password change",
            "Email sending"
        ],
        correct: 0,
        explanation: "A cyber attack is a deliberate attempt to compromise systems, steal data, or disrupt services. Common types include malware, phishing, ransomware, and DDoS."
    },
    {
        question: "What is antivirus software used for?",
        options: [
            "Detecting and removing malware",
            "Speeding internet",
            "Encrypting files",
            "Creating backups"
        ],
        correct: 0,
        explanation: "Antivirus software detects, prevents, and removes malware like viruses, worms, and trojans. Keep it updated and run regular scans for maximum protection."
    },
    {
        question: "What is phishing website?",
        options: [
            "Fake website designed to steal credentials",
            "Secure website",
            "Antivirus page",
            "Firewall dashboard"
        ],
        correct: 0,
        explanation: "Phishing websites mimic legitimate sites to steal personal information. Look for spelling errors, unusual URLs, and always verify the website's authenticity."
    },
    {
        question: "What is cybersecurity awareness?",
        options: [
            "Knowledge of cyber threats and protection methods",
            "Email sending",
            "Internet browsing",
            "File downloading"
        ],
        correct: 0,
        explanation: "Cybersecurity awareness means understanding cyber threats and knowing how to protect yourself. Training and education are key to preventing security incidents."
    },
    {
        question: "What is the best cybersecurity practice?",
        options: [
            "Strong passwords + updates + awareness",
            "Ignoring updates",
            "Using weak passwords",
            "Sharing credentials"
        ],
        correct: 0,
        explanation: "The best cybersecurity combines strong unique passwords, keeping software updated, being aware of threats, using 2FA, and following security best practices consistently."
    }
];

// ==================== QUIZ SEGMENT CONFIGURATION ====================
const quizSegments = {
    general: {
        id: 'general',
        name: 'General Awareness',
        description: 'Test your general cybersecurity knowledge',
        icon: '🛡️',
        questions: null // Will be set from original quizQuestions
    },
    basic: {
        id: 'basic',
        name: 'Basic Awareness',
        description: 'Fundamental cybersecurity concepts for beginners',
        icon: '🌱',
        questions: basicAwarenessQuestions
    },
    intermediate: {
        id: 'intermediate',
        name: 'Intermediate Level',
        description: 'Intermediate cybersecurity concepts and threats',
        icon: '📚',
        questions: intermediateQuestions
    },
    advanced: {
        id: 'advanced',
        name: 'Advanced Cybersecurity',
        description: 'Advanced threats and attack techniques',
        icon: '🔐',
        questions: advancedQuestions
    },
    network: {
        id: 'network',
        name: 'Network Security',
        description: 'Network security and protective measures',
        icon: '🌐',
        questions: networkSecurityQuestions
    },
    bestPractices: {
        id: 'bestPractices',
        name: 'Best Practices',
        description: 'Cybersecurity best practices and habits',
        icon: '✅',
        questions: bestPracticesQuestions
    }
};

// Assign original questions to general segment
quizSegments.general.questions = quizQuestions;

// ==================== QUIZ STATE ====================
let currentQuestion = 0;
let userAnswers = [];
let score = 0;
let currentSegment = 'general';
let currentQuizQuestions = quizQuestions;
let answeredQuestions = []; // Track which questions have been answered

// ==================== QUIZ FUNCTIONS ====================

// Initialize and show segment selection
function showSegmentSelection() {
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-selection').style.display = 'block';
}

// Start quiz with selected segment
function startQuiz(segmentId) {
    currentSegment = segmentId;
    currentQuizQuestions = quizSegments[segmentId].questions;
    
    // Reset quiz state
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    answeredQuestions = [];
    
    document.getElementById('quiz-selection').style.display = 'none';
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('total-q').textContent = currentQuizQuestions.length;
    document.getElementById('segment-title').textContent = quizSegments[segmentId].name;
    
    loadQuestion();
}

// Initialize quiz (legacy function for compatibility)
function startQuiz() {
    currentSegment = 'general';
    currentQuizQuestions = quizQuestions;
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    answeredQuestions = [];
    
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('total-q').textContent = currentQuizQuestions.length;
    loadQuestion();
}

// Load current question
function loadQuestion() {
    const q = currentQuizQuestions[currentQuestion];
    document.getElementById('current-q').textContent = currentQuestion + 1;
    document.getElementById('question-text').textContent = q.question;
    
    // Update progress bar
    const progress = ((currentQuestion) / currentQuizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    // Generate options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        label.id = 'option-' + index;
        label.innerHTML = `
            <input type="radio" name="answer" value="${index}" id="radio-${index}">
            <span>${option}</span>
        `;
        label.addEventListener('click', () => selectOption(index, label));
        optionsContainer.appendChild(label);
    });
    
    // Remove any existing feedback/explanation
    const existingFeedback = document.getElementById('feedback-container');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Hide next/submit button until answer is selected
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('submit-btn').style.display = 'none';
}

// Handle option selection with immediate feedback
function selectOption(index, label) {
    // Check if this question has already been answered
    if (answeredQuestions.includes(currentQuestion)) {
        return; // Prevent changing answer
    }
    
    const q = currentQuizQuestions[currentQuestion];
    const isCorrect = (index === q.correct);
    
    // Mark this question as answered
    answeredQuestions.push(currentQuestion);
    
    // Store answer
    userAnswers[currentQuestion] = index;
    
    // Update score if correct
    if (isCorrect) {
        score++;
    }
    
    // Disable all radio buttons
    document.querySelectorAll('.option-label input').forEach(radio => {
        radio.disabled = true;
    });
    
    // Highlight correct and wrong answers
    const options = document.querySelectorAll('.option-label');
    options.forEach((option, i) => {
        if (i === q.correct) {
            option.classList.add('correct');
        } else if (i === index && !isCorrect) {
            option.classList.add('wrong');
        }
        // Disable click events
        option.style.pointerEvents = 'none';
    });
    
    // Show feedback container
    const quizContent = document.getElementById('quiz-content');
    const feedbackContainer = document.createElement('div');
    feedbackContainer.id = 'feedback-container';
    feedbackContainer.className = 'feedback-container';
    
    if (isCorrect) {
        feedbackContainer.innerHTML = `
            <div class="feedback correct">
                <span class="feedback-icon">✅</span>
                <span class="feedback-text"><strong>Correct!</strong> Great job!</span>
            </div>
        `;
    } else {
        feedbackContainer.innerHTML = `
            <div class="feedback wrong">
                <span class="feedback-icon">❌</span>
                <span class="feedback-text"><strong>Incorrect!</strong></span>
            </div>
            <div class="explanation">
                <strong>💡 Learn:</strong> ${q.explanation}
            </div>
        `;
    }
    
    quizContent.appendChild(feedbackContainer);
    
    // Show appropriate button
    if (currentQuestion < currentQuizQuestions.length - 1) {
        document.getElementById('next-btn').style.display = 'inline-block';
        document.getElementById('submit-btn').style.display = 'none';
    } else {
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('submit-btn').style.display = 'inline-block';
    }
}

// Move to next question
function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

// Submit quiz and show results
async function submitQuiz() {
    // Show results
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    
    // Display score
    document.getElementById('final-score').textContent = score;
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = currentQuizQuestions.length - score;
    
    // Display segment info
    const segmentInfo = document.getElementById('segment-info');
    if (segmentInfo) {
        segmentInfo.textContent = quizSegments[currentSegment].name;
    }
    
    // Determine result message
    let resultMessage = document.getElementById('result-message');
    resultMessage.className = 'result-message';
    
    const percentage = (score / currentQuizQuestions.length) * 100;
    
    if (percentage <= 40) {
        resultMessage.textContent = "🌱 Beginner - Keep learning about cybersecurity!";
        resultMessage.classList.add('beginner');
    } else if (percentage <= 70) {
        resultMessage.textContent = "👍 Good Job! You have solid cybersecurity knowledge.";
        resultMessage.classList.add('good');
    } else {
        resultMessage.textContent = "🏆 Cyber Expert! Excellent cybersecurity awareness!";
        resultMessage.classList.add('expert');
    }
    
    // Try to save to database
    try {
        if (api && api.isAuthenticated()) {
            await api.saveQuizResult(score, currentQuizQuestions.length, currentSegment);
            console.log('Quiz result saved to database');
        } else {
            // Fallback to localStorage for non-authenticated users
            saveQuizToLocalStorage(score, currentQuizQuestions.length, currentSegment);
        }
    } catch (error) {
        console.log('Failed to save to database, using localStorage:', error.message);
        // Fallback to localStorage
        saveQuizToLocalStorage(score, currentQuizQuestions.length, currentSegment);
    }
}

// Save quiz result to localStorage (fallback)
function saveQuizToLocalStorage(score, total, segment) {
    const history = getQuizHistoryLocal();
    const result = {
        score: score,
        total: total,
        segment: segment,
        date: new Date().toISOString()
    };
    history.push(result);
    localStorage.setItem('cyberQuizHistory', JSON.stringify(history));
}

// Get quiz history from localStorage
function getQuizHistoryLocal() {
    const data = localStorage.getItem('cyberQuizHistory');
    return data ? JSON.parse(data) : [];
}

// Retake quiz - go back to segment selection
function retakeQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    answeredQuestions = [];
    
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('quiz-selection').style.display = 'block';
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('progress-fill').style.width = '0%';
}

// Legacy retake function for backward compatibility
function retakeQuizLegacy() {
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    answeredQuestions = [];
    
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-start').style.display = 'block';
    document.getElementById('progress-fill').style.width = '0%';
}

// ==================== INITIALIZATION ====================
// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show segment selection by default
    const quizSelection = document.getElementById('quiz-selection');
    const quizStart = document.getElementById('quiz-start');
    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    
    if (quizSelection) {
        quizSelection.style.display = 'block';
    }
    if (quizStart) {
        quizStart.style.display = 'none';
    }
    if (quizContent) {
        quizContent.style.display = 'none';
    }
    if (quizResult) {
        quizResult.style.display = 'none';
    }
    
    console.log('Quiz initialized - Select a topic to begin!');
});

