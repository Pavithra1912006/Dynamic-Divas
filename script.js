// Game state
let gameState = {
    points: 0,
    co2Saved: 0,
    waterSaved: 0,
    wasteReduced: 0,
    challenges: {
        recycle: 0,
        bike: 0
    }
};

// Load saved data
function loadGameState() {
    const saved = localStorage.getItem('csd-gamestate');
    if (saved) {
        gameState = { ...gameState, ...JSON.parse(saved) };
        updateDisplay();
    }
}

// Save game state
function saveGameState() {
    localStorage.setItem('csd-gamestate', JSON.stringify(gameState));
}

// Update display elements
function updateDisplay() {
    document.getElementById('points').textContent = `${gameState.points} Points`;
    document.getElementById('user-score').textContent = `${gameState.points} pts`;
    document.getElementById('co2-saved').textContent = gameState.co2Saved.toFixed(1);
    document.getElementById('water-saved').textContent = gameState.waterSaved.toFixed(1);
    document.getElementById('waste-reduced').textContent = gameState.wasteReduced.toFixed(1);
    
    // Update challenge progress
    updateChallengeProgress('recycle', gameState.challenges.recycle, 5);
    updateChallengeProgress('bike', gameState.challenges.bike, 3);
}

// Update challenge progress
function updateChallengeProgress(type, current, target) {
    const progress = Math.min((current / target) * 100, 100);
    document.getElementById(`${type}-progress`).style.width = `${progress}%`;
    document.getElementById(`${type}-count`).textContent = `${current}/${target}`;
}

// Complete activity
function completeActivity(type, points, impact) {
    gameState.points += points;
    
    // Update environmental impact based on activity type
    switch(type) {
        case 'recycle':
            gameState.co2Saved += impact;
            gameState.wasteReduced += 0.3;
            gameState.challenges.recycle++;
            break;
        case 'bike':
            gameState.co2Saved += impact;
            gameState.challenges.bike++;
            break;
        case 'plant':
            gameState.co2Saved += impact;
            gameState.waterSaved += 2.0;
            break;
        case 'energy':
            gameState.co2Saved += impact;
            gameState.waterSaved += 1.5;
            break;
    }
    
    updateDisplay();
    saveGameState();
    showNotification(`Great job! +${points} points earned! 🌱`);
    
    // Check for challenge completion
    checkChallengeCompletion();
}

// Check challenge completion
function checkChallengeCompletion() {
    if (gameState.challenges.recycle === 5) {
        showNotification('🏆 Recycling Challenge Complete! Bonus +100 points!');
        gameState.points += 100;
        gameState.challenges.recycle = 0; // Reset for next week
    }
    
    if (gameState.challenges.bike === 3) {
        showNotification('🏆 Biking Challenge Complete! Bonus +150 points!');
        gameState.points += 150;
        gameState.challenges.bike = 0; // Reset for next week
    }
    
    updateDisplay();
    saveGameState();
}

// Quiz functionality
const quizQuestions = [
    {
        question: "What percentage of plastic waste is actually recycled globally?",
        options: ["50%", "25%", "9%", "75%"],
        correct: 2
    },
    {
        question: "How much water does it take to produce one cotton t-shirt?",
        options: ["100L", "500L", "2,700L", "1,000L"],
        correct: 2
    },
    {
        question: "What is the most effective way to reduce carbon footprint?",
        options: ["Recycling", "Using LED bulbs", "Reducing meat consumption", "Shorter showers"],
        correct: 2
    }
];

let currentQuiz = 0;

function loadQuiz() {
    const quiz = quizQuestions[currentQuiz];
    document.getElementById('question').textContent = quiz.question;
    const buttons = document.querySelectorAll('.quiz-options button');
    buttons.forEach((btn, index) => {
        btn.textContent = quiz.options[index];
        btn.onclick = () => answerQuiz(index === quiz.correct);
    });
}

function answerQuiz(correct) {
    if (correct) {
        gameState.points += 25;
        showNotification('Correct! +25 points! 🧠');
    } else {
        showNotification('Not quite right, but keep learning! 📚');
    }
    
    currentQuiz = (currentQuiz + 1) % quizQuestions.length;
    setTimeout(() => {
        loadQuiz();
        updateDisplay();
        saveGameState();
    }, 1500);
}

// Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.remove('hidden');
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 300);
    }, 3000);
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadGameState();
    loadQuiz();
    
    // Add some sample tips
    const tips = [
        "💡 Tip: Unplug electronics when not in use to save energy!",
        "🚰 Tip: Fix leaky faucets to save up to 3,000 gallons per year!",
        "♻️ Tip: Composting reduces waste by up to 30%!",
        "🚲 Tip: Biking 10 miles saves 1 gallon of gas!"
    ];
    
    // Show random tip every 30 seconds
    setInterval(() => {
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        showNotification(randomTip);
    }, 30000);
});