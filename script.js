// ===== ENERGETIC QUIZ GAME JAVASCRIPT =====

class EnergeticQuizGame {
    constructor() {
        this.currentScreen = 'welcome';
        this.currentQuestion = 0;
        this.score = 0;
        this.selectedSubject = '';
        this.questions = [];
        this.userAnswers = [];
        this.startTime = null;
        this.streak = 0;
        this.energyLevel = 75;
        this.powerups = {
            timeFreeze: 3,
            doublePoints: 2,
            hint: 3
        };
        this.isTimeFrozen = false;
        this.doublePointsActive = false;
        
        this.initializeGame();
        this.bindEvents();
        this.startAnimations();
    }

    // Quiz Questions Database
    quizDatabase = {
        math: [
            {
                question: "What is 15 × 8?",
                answers: ["120", "110", "130", "140"],
                correct: 0,
                motivation: "Math wizard! 🧮"
            },
            {
                question: "What is the square root of 144?",
                answers: ["11", "12", "13", "14"],
                correct: 1,
                motivation: "Perfect calculation! 🎯"
            },
            {
                question: "What is 25% of 200?",
                answers: ["45", "50", "55", "60"],
                correct: 1,
                motivation: "Excellent percentage work! 💯"
            },
            {
                question: "What is 9²?",
                answers: ["79", "81", "83", "85"],
                correct: 1,
                motivation: "Squared away perfectly! 🚀"
            },
            {
                question: "What is 3.14 × 10?",
                answers: ["31.4", "3.14", "314", "0.314"],
                correct: 0,
                motivation: "Pi perfection! π"
            }
        ],
        science: [
            {
                question: "What is the chemical symbol for gold?",
                answers: ["Go", "Gd", "Au", "Ag"],
                correct: 2,
                motivation: "Elementary excellence! ⚛️"
            },
            {
                question: "How many planets are in our solar system?",
                answers: ["7", "8", "9", "10"],
                correct: 1,
                motivation: "Stellar knowledge! 🌟"
            },
            {
                question: "What is the speed of light?",
                answers: ["299,792 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
                correct: 0,
                motivation: "Lightning fast thinking! ⚡"
            },
            {
                question: "What is H₂O?",
                answers: ["Hydrogen", "Oxygen", "Water", "Carbon Dioxide"],
                correct: 2,
                motivation: "H₂Oh yeah! 💧"
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                correct: 1,
                motivation: "Photosynthesis pro! 🌱"
            }
        ],
        history: [
            {
                question: "In which year did World War II end?",
                answers: ["1944", "1945", "1946", "1947"],
                correct: 1,
                motivation: "Historical hero! 📜"
            },
            {
                question: "Who was the first President of the United States?",
                answers: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
                correct: 2,
                motivation: "Presidential knowledge! 🇺🇸"
            },
            {
                question: "Which ancient wonder of the world still stands today?",
                answers: ["Colossus of Rhodes", "Great Pyramid of Giza", "Hanging Gardens", "Lighthouse of Alexandria"],
                correct: 1,
                motivation: "Timeless wisdom! ⏳"
            },
            {
                question: "In which year did Christopher Columbus reach the Americas?",
                answers: ["1490", "1491", "1492", "1493"],
                correct: 2,
                motivation: "Explorer extraordinaire! 🗺️"
            },
            {
                question: "Which empire built Machu Picchu?",
                answers: ["Aztec", "Maya", "Inca", "Olmec"],
                correct: 2,
                motivation: "Ancient architect! 🏛️"
            }
        ],
        geography: [
            {
                question: "What is the capital of Japan?",
                answers: ["Kyoto", "Osaka", "Tokyo", "Nagoya"],
                correct: 2,
                motivation: "Geography genius! 🗾"
            },
            {
                question: "Which is the longest river in the world?",
                answers: ["Amazon", "Nile", "Yangtze", "Mississippi"],
                correct: 1,
                motivation: "River ruler! 🌊"
            },
            {
                question: "How many continents are there?",
                answers: ["5", "6", "7", "8"],
                correct: 2,
                motivation: "Continental champion! 🌍"
            },
            {
                question: "What is the smallest country in the world?",
                answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                correct: 1,
                motivation: "Tiny but mighty! 🏰"
            },
            {
                question: "Which desert is the largest in the world?",
                answers: ["Sahara", "Arabian", "Gobi", "Antarctica"],
                correct: 3,
                motivation: "Desert discoverer! 🏜️"
            }
        ]
    };

    // Motivational Messages
    motivationalMessages = [
        "You're crushing it! Keep going! 💪",
        "Amazing progress! You're a star! ⭐",
        "Knowledge is power! You're getting stronger! 📚",
        "Fantastic work! Keep that energy up! ⚡",
        "You're on fire! Keep learning! 🔥",
        "Brilliant mind at work! 🧠",
        "You're unstoppable! Keep pushing! 🚀",
        "Study champion in the making! 🏆",
        "Your brain is getting bigger! 🧠",
        "Learning legend! Keep it up! 🌟"
    ];

    // Achievement Messages
    achievementMessages = [
        { min: 0, max: 20, message: "Knowledge Seeker", icon: "fas fa-seedling" },
        { min: 21, max: 40, message: "Learning Warrior", icon: "fas fa-shield-alt" },
        { min: 41, max: 60, message: "Study Champion", icon: "fas fa-trophy" },
        { min: 61, max: 80, message: "Wisdom Master", icon: "fas fa-crown" },
        { min: 81, max: 100, message: "Genius Level", icon: "fas fa-star" }
    ];

    initializeGame() {
        this.showScreen('welcome');
        this.updateEnergyDisplay();
        this.updatePowerupsDisplay();
        this.createFloatingShapes();
    }

    bindEvents() {
        // Subject selection
        document.querySelectorAll('.subject-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectSubject(e.currentTarget.dataset.subject);
            });
        });

        // Start button
        document.getElementById('startBtn').addEventListener('click', () => {
            this.startQuiz();
        });

        // Answer buttons (delegated)
        document.getElementById('answersGrid').addEventListener('click', (e) => {
            if (e.target.classList.contains('answer-btn')) {
                this.selectAnswer(parseInt(e.target.dataset.answer));
            }
        });

        // Results screen buttons
        document.getElementById('retryBtn').addEventListener('click', () => {
            this.retryQuiz();
        });

        document.getElementById('homeBtn').addEventListener('click', () => {
            this.goHome();
        });

        document.getElementById('shareBtn').addEventListener('click', () => {
            this.shareScore();
        });

        // Power-ups
        document.getElementById('timeFreeze').addEventListener('click', () => {
            this.activatePowerup('timeFreeze');
        });

        document.getElementById('doublePoints').addEventListener('click', () => {
            this.activatePowerup('doublePoints');
        });

        document.getElementById('hintPower').addEventListener('click', () => {
            this.activatePowerup('hint');
        });
    }

    selectSubject(subject) {
        this.selectedSubject = subject;
        
        // Update UI to show selection
        document.querySelectorAll('.subject-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        document.querySelector(`[data-subject="${subject}"]`).classList.add('selected');
        
        // Enable start button
        document.getElementById('startBtn').disabled = false;
        document.getElementById('startBtn').style.opacity = '1';
        
        this.showFloatingMessage(`Great choice! Let's master ${subject}! 🎯`);
    }

    startQuiz() {
        if (!this.selectedSubject) {
            this.showFloatingMessage('Please select a subject first! 📚');
            return;
        }

        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.startTime = Date.now();
        this.streak = 0;
        
        // Load questions for selected subject
        this.questions = [...this.quizDatabase[this.selectedSubject]];
        this.shuffleArray(this.questions);
        
        this.showScreen('quiz');
        this.loadQuestion();
        this.updateProgress();
        
        this.showFloatingMessage('Quiz started! Show your knowledge! 🚀');
    }

    loadQuestion() {
        const question = this.questions[this.currentQuestion];
        
        document.getElementById('questionNumber').textContent = `Question ${this.currentQuestion + 1}`;
        document.getElementById('questionText').textContent = question.question;
        
        const answersGrid = document.getElementById('answersGrid');
        answersGrid.innerHTML = '';
        
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.dataset.answer = index;
            button.textContent = answer;
            button.style.animationDelay = `${index * 0.1}s`;
            answersGrid.appendChild(button);
        });
        
        // Add energy boost animation
        this.boostEnergy(5);
    }

    selectAnswer(answerIndex) {
        const question = this.questions[this.currentQuestion];
        const answerButtons = document.querySelectorAll('.answer-btn');
        
        // Disable all buttons
        answerButtons.forEach(btn => btn.disabled = true);
        
        // Show correct/incorrect feedback
        answerButtons[answerIndex].classList.add(answerIndex === question.correct ? 'correct' : 'incorrect');
        
        if (answerIndex !== question.correct) {
            answerButtons[question.correct].classList.add('correct');
        }
        
        // Record answer
        this.userAnswers.push({
            question: question.question,
            userAnswer: answerIndex,
            correctAnswer: question.correct,
            isCorrect: answerIndex === question.correct
        });
        
        // Update score and streak
        if (answerIndex === question.correct) {
            const points = this.doublePointsActive ? 20 : 10;
            this.score += points;
            this.streak++;
            this.boostEnergy(10);
            this.showMotivationPopup(question.motivation);
            this.showFloatingMessage(this.getRandomMotivationalMessage());
            this.createMotivationParticles();
        } else {
            this.streak = 0;
            this.energyLevel = Math.max(0, this.energyLevel - 5);
        }
        
        this.updateScoreDisplay();
        this.updateEnergyDisplay();
        
        // Reset power-ups
        this.doublePointsActive = false;
        
        // Move to next question or show results
        setTimeout(() => {
            this.currentQuestion++;
            if (this.currentQuestion < this.questions.length) {
                this.loadQuestion();
                this.updateProgress();
            } else {
                this.showResults();
            }
        }, 2000);
    }

    showResults() {
        this.showScreen('results');
        
        const finalScore = document.getElementById('finalScore');
        const achievementText = document.getElementById('achievementText');
        const achievementBadge = document.getElementById('achievementBadge');
        const correctAnswers = document.getElementById('correctAnswers');
        const timeSpent = document.getElementById('timeSpent');
        const streakCount = document.getElementById('streakCount');
        const motivationalMessage = document.getElementById('motivationalMessage');
        
        // Calculate stats
        const correctCount = this.userAnswers.filter(answer => answer.isCorrect).length;
        const totalTime = Math.floor((Date.now() - this.startTime) / 1000);
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        
        // Update displays
        finalScore.textContent = this.score;
        correctAnswers.textContent = correctCount;
        timeSpent.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        streakCount.textContent = this.streak;
        
        // Achievement
        const achievement = this.achievementMessages.find(a => this.score >= a.min && this.score <= a.max);
        achievementText.textContent = achievement.message;
        achievementBadge.innerHTML = `<i class="${achievement.icon}"></i><span>${achievement.message}</span>`;
        
        // Motivational message
        motivationalMessage.innerHTML = `<p>"${this.getRandomMotivationalMessage()}" 📚</p>`;
        
        // Celebration animation
        this.startCelebrationAnimation();
        this.createConfetti();
        
        // Save progress
        this.saveProgress();
    }

    // Utility Functions
    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        document.getElementById(`${screenName}Screen`).classList.add('active');
        this.currentScreen = screenName;
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('questionCounter').textContent = `${this.currentQuestion + 1}/${this.questions.length}`;
    }

    updateScoreDisplay() {
        document.getElementById('scoreDisplay').textContent = this.score;
        
        // Add animation
        const scoreElement = document.querySelector('.score-display');
        scoreElement.classList.add('success-animation');
        setTimeout(() => scoreElement.classList.remove('success-animation'), 600);
    }

    updateEnergyDisplay() {
        document.getElementById('energyFill').style.width = `${this.energyLevel}%`;
        
        if (this.energyLevel >= 80) {
            document.getElementById('energyFill').style.background = 'linear-gradient(90deg, #4ecdc4, #44a08d)';
        } else if (this.energyLevel >= 50) {
            document.getElementById('energyFill').style.background = 'linear-gradient(90deg, #ffd700, #ffed4e)';
        } else {
            document.getElementById('energyFill').style.background = 'linear-gradient(90deg, #ff6b6b, #ee5a24)';
        }
    }

    boostEnergy(amount) {
        this.energyLevel = Math.min(100, this.energyLevel + amount);
        this.updateEnergyDisplay();
    }

    updatePowerupsDisplay() {
        document.querySelector('#timeFreeze .powerup-count').textContent = this.powerups.timeFreeze;
        document.querySelector('#doublePoints .powerup-count').textContent = this.powerups.doublePoints;
        document.querySelector('#hintPower .powerup-count').textContent = this.powerups.hint;
    }

    activatePowerup(powerupType) {
        if (this.powerups[powerupType] <= 0) {
            this.showFloatingMessage('No power-ups left! 🔋');
            return;
        }
        
        this.powerups[powerupType]--;
        this.updatePowerupsDisplay();
        
        switch (powerupType) {
            case 'timeFreeze':
                this.isTimeFrozen = true;
                this.showFloatingMessage('Time frozen! ❄️');
                setTimeout(() => {
                    this.isTimeFrozen = false;
                }, 5000);
                break;
                
            case 'doublePoints':
                this.doublePointsActive = true;
                this.showFloatingMessage('Double points activated! 2️⃣✨');
                break;
                
            case 'hint':
                this.showHint();
                break;
        }
    }

    showHint() {
        const question = this.questions[this.currentQuestion];
        const answerButtons = document.querySelectorAll('.answer-btn');
        
        // Highlight the correct answer briefly
        answerButtons[question.correct].style.border = '3px solid #ffd700';
        answerButtons[question.correct].style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.6)';
        
        setTimeout(() => {
            answerButtons[question.correct].style.border = '';
            answerButtons[question.correct].style.boxShadow = '';
        }, 2000);
        
        this.showFloatingMessage('Hint revealed! 💡');
    }

    showMotivationPopup(message) {
        const popup = document.getElementById('motivationPopup');
        popup.querySelector('.popup-text').textContent = message;
        popup.classList.add('show');
        
        setTimeout(() => {
            popup.classList.remove('show');
        }, 2000);
    }

    showFloatingMessage(message) {
        const container = document.getElementById('floatingMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'floating-message';
        messageElement.textContent = message;
        
        // Random position
        const randomX = Math.random() * 200 - 100;
        messageElement.style.left = `${randomX}px`;
        
        container.appendChild(messageElement);
        
        setTimeout(() => {
            messageElement.remove();
        }, 2000);
    }

    getRandomMotivationalMessage() {
        return this.motivationalMessages[Math.floor(Math.random() * this.motivationalMessages.length)];
    }

    createMotivationParticles() {
        const container = document.getElementById('motivationParticles');
        
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    }

    createConfetti() {
        const celebration = document.getElementById('celebrationAnimation');
        celebration.style.display = 'block';
        
        setTimeout(() => {
            celebration.style.display = 'none';
        }, 5000);
    }

    startCelebrationAnimation() {
        // Add celebration effects
        document.body.style.animation = 'celebration-glow 2s ease-in-out';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }

    createFloatingShapes() {
        // Additional floating shapes for energy
        setInterval(() => {
            if (Math.random() < 0.3) {
                this.createFloatingShape();
            }
        }, 3000);
    }

    createFloatingShape() {
        const shape = document.createElement('div');
        shape.className = 'shape';
        shape.style.width = Math.random() * 40 + 20 + 'px';
        shape.style.height = shape.style.width;
        shape.style.left = Math.random() * 100 + '%';
        shape.style.top = '-50px';
        shape.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        shape.style.opacity = '0.3';
        
        document.querySelector('.floating-shapes').appendChild(shape);
        
        // Animate falling
        let position = -50;
        const fallInterval = setInterval(() => {
            position += 2;
            shape.style.top = position + 'px';
            
            if (position > window.innerHeight) {
                clearInterval(fallInterval);
                shape.remove();
            }
        }, 50);
    }

    startAnimations() {
        // Continuous animations
        setInterval(() => {
            this.pulseElements();
        }, 2000);
        
        // Random motivational messages
        setInterval(() => {
            if (this.currentScreen === 'quiz' && Math.random() < 0.1) {
                this.showFloatingMessage(this.getRandomMotivationalMessage());
            }
        }, 10000);
    }

    pulseElements() {
        const elements = document.querySelectorAll('.energy-icon, .score-display, .progress-fill');
        elements.forEach(element => {
            element.style.transform = 'scale(1.05)';
            setTimeout(() => {
                element.style.transform = '';
            }, 200);
        });
    }

    retryQuiz() {
        this.startQuiz();
    }

    goHome() {
        this.showScreen('welcome');
        this.selectedSubject = '';
        document.querySelectorAll('.subject-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.getElementById('startBtn').disabled = true;
        document.getElementById('startBtn').style.opacity = '0.6';
    }

    shareScore() {
        const shareText = `I just scored ${this.score} points on EnerQuiz! 🎯 Join me in making studying fun and energetic! 📚⚡`;
        
        if (navigator.share) {
            navigator.share({
                title: 'EnerQuiz Score',
                text: shareText,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(shareText);
            this.showFloatingMessage('Score copied to clipboard! 📋');
        }
    }

    saveProgress() {
        const progress = {
            totalScore: this.score,
            correctAnswers: this.userAnswers.filter(a => a.isCorrect).length,
            totalQuestions: this.questions.length,
            streak: this.streak,
            subject: this.selectedSubject,
            date: new Date().toISOString()
        };
        
        let allProgress = JSON.parse(localStorage.getItem('enerquiz_progress') || '[]');
        allProgress.push(progress);
        localStorage.setItem('enerquiz_progress', JSON.stringify(allProgress));
        
        this.showFloatingMessage('Progress saved! Keep learning! 📈');
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
}

// Add CSS animations keyframes for celebrations
const celebrationStyles = `
    @keyframes celebration-glow {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.2) saturate(1.3); }
    }
    
    .selected {
        transform: scale(1.1) !important;
        box-shadow: 0 15px 40px rgba(255, 215, 0, 0.6) !important;
        border: 3px solid #ffd700 !important;
    }
    
    #startBtn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none !important;
    }
`;

// Add celebration styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = celebrationStyles;
document.head.appendChild(styleSheet);

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new EnergeticQuizGame();
});

// Add some fun keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '4') {
        const answerIndex = parseInt(e.key) - 1;
        const answerButtons = document.querySelectorAll('.answer-btn:not(:disabled)');
        if (answerButtons[answerIndex]) {
            answerButtons[answerIndex].click();
        }
    }
    
    if (e.key === 'Enter' && document.getElementById('startBtn').disabled === false) {
        document.getElementById('startBtn').click();
    }
    
    if (e.key === 'Escape') {
        const game = window.energeticQuiz;
        if (game && game.currentScreen === 'quiz') {
            game.goHome();
        }
    }
});

// Make game instance globally available for debugging
window.addEventListener('load', () => {
    window.energeticQuiz = new EnergeticQuizGame();
});