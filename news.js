// Cyber News API Integration
// Using NewsData.io API (free tier available)
// Get your free API key at: https://newsdata.io/

const GNEWS_API_KEY = 'pub_420e6aa7778a4312b38b88be0fbf05c6'; // Your API key
const GNEWS_BASE_URL = 'https://newsdata.io/api/1/news';

// Fallback news data in case API is not configured
const fallbackNews = [
    {
        title: "New Password Guidelines Released",
        description: "NIST has released new guidelines recommending longer passwords and the elimination of mandatory periodic password changes.",
        url: "password-safety.html",
        image: null,
        publishedAt: "2026-01-15T00:00:00Z",
        source: { name: "Cyber Awareness" }
    },
    {
        title: "AI-Powered Phishing Attacks on the Rise",
        description: "Cybercriminals are now using AI to create highly convincing phishing emails. Learn to identify the signs.",
        url: "phishing.html",
        image: null,
        publishedAt: "2026-01-12T00:00:00Z",
        source: { name: "Cyber Awareness" }
    },
    {
        title: "Ransomware Threats Target Small Businesses",
        description: "Small businesses are increasingly becoming targets of ransomware attacks. Discover essential protection measures.",
        url: "malware.html",
        image: null,
        publishedAt: "2026-01-10T00:00:00Z",
        source: { name: "Cyber Awareness" }
    },
    {
        title: "Mobile Malware Detection Increased by 50%",
        description: "Mobile malware detections have surged significantly. Get tips on how to keep your smartphone secure.",
        url: "malware.html",
        image: null,
        publishedAt: "2026-01-08T00:00:00Z",
        source: { name: "Cyber Awareness" }
    },
    {
        title: "HTTPS Adoption Reaches All-Time High",
        description: "Over 80% of websites now use HTTPS. However, scammers are finding new ways to create fake secure sites.",
        url: "lab.html",
        image: null,
        publishedAt: "2026-01-05T00:00:00Z",
        source: { name: "Cyber Awareness" }
    },
    {
        title: "Passkeys: The Future of Authentication",
        description: "Major tech companies are pushing passkeys as a passwordless solution. Learn about this new technology.",
        url: "password-safety.html",
        image: null,
        publishedAt: "2026-01-03T00:00:00Z",
        source: { name: "Cyber Awareness" }
    }
];

// Initialize news page
document.addEventListener('DOMContentLoaded', function() {
    loadNews();
});

async function loadNews() {
    console.log("loadNews function running");
    const newsGrid = document.getElementById('news-grid');
    
    if (!newsGrid) return;
    
    // Show loading state
    newsGrid.innerHTML = '<p class="loading">Loading latest cyber security news...</p>';
    
    try {
        // Try to fetch from API
        const news = await fetchCyberNews();
        console.log("NEWS PASSED TO DISPLAY:", news);
        displayNews(news);
    } catch (error) {
        console.log('Using fallback news data:', error);
        displayNews(fallbackNews);
    }
}

async function fetchCyberNews() {

    if (!GNEWS_API_KEY) {
        throw new Error('API key missing');
    }

    const url = `${GNEWS_BASE_URL}?q=cybersecurity&language=en&apikey=${GNEWS_API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    console.log("API DATA:", data);
    return data.results || [];
}

function displayNews(articles) {
     console.log("Articles received:", articles);
    const newsGrid = document.getElementById('news-grid');
    
    if (!articles || articles.length === 0) {
        newsGrid.innerHTML = '<p class="no-news">No news articles available.</p>';
        return;
    }
    
    let html = '';
    
    articles.forEach((article, index) => {
        // Handle different API response formats
        const date = formatDate(article.pubDate || article.publishedAt);
        const title = article.title || 'Untitled';
        const description = article.description || article.content || 'No description available.';
        const articleUrl = article.link || article.url || '#';
        const category = getCategoryFromTitle(title);
        const icon = getCategoryIcon(category);
        
        html += `
            <article class="news-card">
                <div class="news-image">${icon}</div>
                <div class="news-content">
                    <span class="news-date">${date}</span>
                    <span class="news-category">${category}</span>
                    <h3>${title}</h3>
                    <p>${description}</p>
                    <a href="${articleUrl}" target="_blank" class="read-more">${articleUrl !== '#' ? 'Read More →' : 'Learn More →'}</a>
                </div>
            </article>
        `;
    });
    
    newsGrid.innerHTML = html;
}

function formatDate(dateString) {
    if (!dateString) return 'Recently';
    
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch {
        return 'Recently';
    }
}

function getCategoryFromTitle(title) {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes('password') || titleLower.includes('authentication') || titleLower.includes('login')) {
        return 'Password Security';
    } else if (titleLower.includes('phishing') || titleLower.includes('email') || titleLower.includes('scam')) {
        return 'Phishing';
    } else if (titleLower.includes('malware') || titleLower.includes('ransomware') || titleLower.includes('virus')) {
        return 'Malware';
    } else if (titleLower.includes('mobile') || titleLower.includes('phone') || titleLower.includes('app')) {
        return 'Mobile Security';
    } else if (titleLower.includes('https') || titleLower.includes('browser') || titleLower.includes('website')) {
        return 'Safe Browsing';
    } else if (titleLower.includes('data') || titleLower.includes('breach') || titleLower.includes('leak')) {
        return 'Data Security';
    } else {
        return 'Cybersecurity';
    }
}

function getCategoryIcon(category) {
    const icons = {
        'Password Security': '🔐',
        'Phishing': '🎣',
        'Malware': '🦠',
        'Mobile Security': '📱',
        'Safe Browsing': '🌐',
        'Data Security': '🔒',
        'Cybersecurity': '🛡️'
    };
    return icons[category] || '🛡️';
}

// Export for use in other files if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadNews, fetchCyberNews, displayNews };
}

