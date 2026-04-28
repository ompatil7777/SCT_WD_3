// Quiz Questions Data
const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Markup Language"],
        correct: 0
    },
    {
        question: "Which CSS property is used to control the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        correct: 2
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<js>", "<scripting>", "<javascript>", "<script>"],
        correct: 3
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["alert('Hello World');", "msgBox('Hello World');", "msg('Hello World');", "alertBox('Hello World');"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
        correct: 2
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQ = document.getElementById('current-q');
const totalQ = document.getElementById('total-q');
const timeLeftDisplay = document.getElementById('time-left');

const scoreDisplay = document.getElementById('score');
const maxScoreDisplay = document.getElementById('max-score');
const feedbackMsg = document.getElementById('feedback-msg');

// Game State Variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

// Initialize Quiz Max Numbers
totalQ.textContent = questions.length;
maxScoreDisplay.textContent = questions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', loadNextQuestion);
restartBtn.addEventListener('click', resetQuiz);

/**
 * Start the Quiz
 */
function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

/**
 * Load a Question and Options
 */
function loadQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    currentQ.textContent = currentQuestionIndex + 1;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option');
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });

    startTimer();
}

/**
 * Reset UI state for the new question
 */
function resetState() {
    nextBtn.classList.add('hide');
    optionsContainer.innerHTML = '';
    clearInterval(timer);
    timeLeft = 15;
    timeLeftDisplay.textContent = timeLeft;
}

/**
 * Handle Question Timer
 */
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

/**
 * Handle User Answer Selection
 */
function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e.target;
    const selectedIndex = parseInt(selectedBtn.dataset.index);
    const correctIndex = questions[currentQuestionIndex].correct;

    const options = document.querySelectorAll('.option');
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));

    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
        options[correctIndex].classList.add('correct'); // Reveal correct answer
    }

    nextBtn.classList.remove('hide');
}

/**
 * Handle Time Out
 */
function handleTimeout() {
    const correctIndex = questions[currentQuestionIndex].correct;
    const options = document.querySelectorAll('.option');
    
    options.forEach(opt => opt.classList.add('disabled'));
    options[correctIndex].classList.add('correct'); // Reveal correct answer
    
    nextBtn.classList.remove('hide');
}

/**
 * Proceed to the next question or show results
 */
function loadNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

/**
 * Display Final Results
 */
function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    scoreDisplay.textContent = score;

    // Custom feedback logic
    if (score === questions.length) {
        feedbackMsg.textContent = "Perfect! You're a master!";
    } else if (score >= questions.length / 2) {
        feedbackMsg.textContent = "Good job! Keep practicing.";
    } else {
        feedbackMsg.textContent = "You might want to study a bit more.";
    }
}

/**
 * Restart the Quiz from the beginning
 */
function resetQuiz() {
    resultScreen.classList.remove('active');
    startQuiz();
}
