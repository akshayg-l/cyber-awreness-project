// Quiz History Management
const QUIZ_HISTORY_KEY = 'cyberQuizHistory';
const LAB_COMPLETION_KEY = 'cyberLabCompletions';

// Segment name mapping
const segmentNames = {
    'general': 'General Awareness',
    'basic': 'Basic Awareness',
    'intermediate': 'Intermediate Level',
    'advanced': 'Advanced Cybersecurity',
    'network': 'Network Security',
    'bestPractices': 'Best Practices'
};

// Initialize quiz history on page load
document.addEventListener('DOMContentLoaded', function() {
    loadQuizHistory();
    displayCyberAwarenessScore();
});

function loadQuizHistory() {
    const historyList = document.getElementById('quiz-history-list');
    
    if (!historyList) return;
    
    const history = getQuizHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="no-history">No quiz attempts yet. Take a quiz to see your history!</p>';
        return;
    }
    
    // Display history list (most recent first)
    let html = '';
    history.slice().reverse().forEach(function(attempt) {
        const date = new Date(attempt.date).toLocaleDateString();
        const percentage = (attempt.score / attempt.total) * 100;
        
        // Get segment name
        const segmentName = segmentNames[attempt.segment] || attempt.segment || 'General';
        
        let badge = '';
        if (percentage >= 80) {
            badge = '<span class="badge expert">🏆 Expert</span>';
        } else if (percentage >= 50) {
            badge = '<span class="badge good">👍 Good</span>';
        } else {
            badge = '<span class="badge beginner">🌱 Beginner</span>';
        }
        
        html += '<div class="history-item">' +
            '<div class="history-info">' +
            '<span class="history-segment">' + segmentName + '</span>' +
            '<span class="history-date">' + date + '</span>' +
            badge +
            '</div>' +
            '<div class="history-score">' +
            '<span class="score-number">' + attempt.score + '</span>' +
            '<span class="score-total">/ ' + attempt.total + '</span>' +
            '</div>' +
            '</div>';
    });
    
    historyList.innerHTML = html;
}

function getQuizHistory() {
    const data = localStorage.getItem(QUIZ_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
}

function saveQuizResult(score, total, segment) {
    const history = getQuizHistory();
    const result = {
        score: score,
        total: total,
        segment: segment || 'general',
        date: new Date().toISOString()
    };
    history.push(result);
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history));
}

function clearQuizHistory() {
    localStorage.removeItem(QUIZ_HISTORY_KEY);
    loadQuizHistory();
}

// ==================== CYBER AWARENESS SCORE SYSTEM ====================

function calculateCyberAwarenessScore() {
    const history = getQuizHistory();
    const labCompletions = getLabCompletions();
    
    if (history.length === 0 && labCompletions.length === 0) {
        return { score: 0, level: 'Novice', levelKey: 'novice' };
    }
    
    let weightedScore = 0;
    let totalWeight = 0;
    
    if (history.length > 0) {
        const sortedHistory = history.slice().sort(function(a, b) {
            return new Date(b.date) - new Date(a.date);
        });
        const recentQuizzes = sortedHistory.slice(0, 6);
        
        recentQuizzes.forEach(function(quiz, index) {
            const weight = index + 1;
            const percentage = (quiz.score / quiz.total) * 100;
            weightedScore += percentage * weight;
            totalWeight += weight * 100;
        });
        
        weightedScore = (weightedScore / totalWeight) * 100;
    }
    
    const labBonus = Math.min(labCompletions.length * 7, 20);
    
    let consistencyBonus = 0;
    if (history.length >= 3) consistencyBonus = 5;
    if (history.length >= 6) consistencyBonus = 15;
    
    const quizComponent = weightedScore * 0.7;
    const labComponent = labBonus;
    const consistencyComponent = consistencyBonus;
    
    // Calculate total marks (out of 60 for 6 segments)
    const totalMarks = history.reduce(function(sum, quiz) {
        return sum + quiz.score;
    }, 0);
    
    const finalScore = Math.min(100, Math.round(quizComponent + labComponent + consistencyComponent));
    
    const levelInfo = getLevelFromScore(finalScore);
    
    return {
        score: finalScore,
        level: levelInfo.name,
        levelKey: levelInfo.key,
        progress: levelInfo.progress,
        nextLevel: levelInfo.next,
        quizAverage: weightedScore.toFixed(1),
        labCount: labCompletions.length,
        quizCount: history.length,
        totalMarks: totalMarks
    };
}

function getLevelFromScore(score) {
    if (score >= 86) {
        return { name: 'Expert', key: 'expert', progress: ((score - 86) / 14) * 100, next: null };
    } else if (score >= 71) {
        return { name: 'Advanced', key: 'advanced', progress: ((score - 71) / 14) * 100, next: 'Expert' };
    } else if (score >= 51) {
        return { name: 'Competent', key: 'competent', progress: ((score - 51) / 19) * 100, next: 'Advanced' };
    } else if (score >= 31) {
        return { name: 'Learner', key: 'learner', progress: ((score - 31) / 19) * 100, next: 'Competent' };
    } else {
        return { name: 'Novice', key: 'novice', progress: (score / 30) * 100, next: 'Learner' };
    }
}

function displayCyberAwarenessScore() {
    const casContainer = document.getElementById('cas-display');
    if (!casContainer) return;
    
    const cas = calculateCyberAwarenessScore();
    
    // Calculate marks display (out of 60 for 6 segments)
    const marksDisplay = cas.totalMarks > 0 ? cas.totalMarks + '/60' : '0/60';
    
    let html = '<div class="cas-main">' +
        '<div class="cas-circle">' +
        '<span class="cas-score">' + cas.score + '</span>' +
        '<span class="cas-label">%</span>' +
        '</div>' +
        '<div class="cas-info">' +
        '<span class="cas-level cas-level-' + cas.levelKey + '">' + getLevelIcon(cas.levelKey) + ' ' + cas.level + '</span>';
    
    if (cas.nextLevel) {
        html += '<span class="cas-next">Next: ' + cas.nextLevel + '</span>';
    } else {
        html += '<span class="cas-next">Maximum Level!</span>';
    }
    
    html += '</div>' +
        '</div>' +
        '<div class="marks-display">' +
        '<span class="marks-label">Total Marks:</span>' +
        '<span class="marks-value">' + marksDisplay + '</span>' +
        '<span class="marks-note">(6 Segments x 10 Questions)</span>' +
        '</div>' +
        '<div class="cas-progress-container">' +
        '<div class="cas-progress-bar">' +
        '<div class="cas-progress-fill cas-progress-' + cas.levelKey + '" style="width: ' + cas.progress + '%"></div>' +
        '</div>' +
        '<span class="cas-progress-label">' + Math.round(cas.progress) + '% to next level</span>' +
        '</div>' +
        '<div class="cas-stats">' +
        '<div class="cas-stat">' +
        '<span class="cas-stat-value">' + cas.quizCount + '</span>' +
        '<span class="cas-stat-label">Segments Completed</span>' +
        '</div>' +
        '<div class="cas-stat">' +
        '<span class="cas-stat-value">' + cas.labCount + '</span>' +
        '<span class="cas-stat-label">Labs</span>' +
        '</div>' +
        '<div class="cas-stat">' +
        '<span class="cas-stat-value">' + cas.quizAverage + '%</span>' +
        '<span class="cas-stat-label">Average</span>' +
        '</div>' +
        '</div>';
    
    casContainer.innerHTML = html;
}

function getLevelIcon(levelKey) {
    const icons = {
        'novice': '🔴',
        'learner': '🟡',
        'competent': '🟢',
        'advanced': '🔵',
        'expert': '🏆'
    };
    return icons[levelKey] || '🔴';
}

function getLabCompletions() {
    const data = localStorage.getItem(LAB_COMPLETION_KEY);
    return data ? JSON.parse(data) : [];
}

function markLabComplete(labId) {
    const completions = getLabCompletions();
    if (!completions.includes(labId)) {
        completions.push(labId);
        localStorage.setItem(LAB_COMPLETION_KEY, JSON.stringify(completions));
    }
}

