
const questions = [
    {
        question: "What is the capital of Nigeria?",
        answer: "abuja"
    },
    {
        question: "What gas do plants absorb during photosynthesis?",
        answer: "Carbon dioxide"
    },
    {
        question: "What is the basic unit of life?",
        answer: "Cell"
    },
    {
        question: "Which organ pumps blood around the body?",
        answer: "Heart"
    },
    {
        question: "What is the chemical formula for water?",
        answer: "H2O"
    },
    {
      question: "What is the largest planet in our solar system?",
        answer: "jupiter"
    },
    {
      question: "How many continents are there?",
        answer: "7"
    },
    {
      question: "What is the chemical symbol for water?",
        answer: "H2O"
    },
    {
      question: "Which animal is called the “king of the jungle”?",
        answer: "lion"
    },
    {
      question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
      question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
      question: "What is the largest animal on Earth?",
        answer: "blue whale"
    },
    {
      question: "What is the fastest land animal?",
        answer: "itoro akpan"
    }
];

let currentQuestion = 0;
let score = 0;
//timer
let timeLeft = 180; 
let timerId;
let quizFinished = false;

const timerElement = document.getElementById("timer");

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = String(timeLeft % 60).padStart(2, "0");
    timerElement.textContent = `Time left: ${minutes}:${seconds}`;
}

function startTimer() {
    updateTimerDisplay();
    timerId = setInterval(function () {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            showFinalScore(true); 
        }
    }, 1000);
}

const questionElement = document.getElementById("question");
const answerInput = document.getElementById("answer");
const button = document.getElementById("main-btn");
const note = document.querySelector(".note");

// Display the current question
function showQuestion() {
    questionElement.textContent =
        `Question ${currentQuestion + 1}: ${questions[currentQuestion].question}`;

    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.style.display = "block";

    note.style.display = "block";
    button.textContent = "Next Question";
}

// Submit answer and immediately move forward
button.addEventListener("click", function () {
    const userAnswer = answerInput.value.trim();

    // Don't continue if the answer is empty
    if (userAnswer === "") {
        return;
    }

    const correctAnswer = questions[currentQuestion].answer;

    // Mark the answer silently
    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        score++;
    }

    // Move to the next question immediately
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showFinalScore();
    }
});

// Show score at the end
function showFinalScore(timeUp = false) {
    if (quizFinished) return;
    quizFinished = true;
    clearInterval(timerId);

    questionElement.textContent = timeUp
        ? `Time's up! You scored ${score} out of ${questions.length}.`
        : `You're done with this quiz, you scored ${score} out of ${questions.length}.`;

    answerInput.style.display = "none";
    button.style.display = "none";
    note.style.display = "none";
    timerElement.style.display = "none";
}
// Start the quiz
showQuestion();



// Inside your renderer.js or frontend script
document.getElementById('my-action-button').addEventListener('click', () => {

    // Check if running inside the actual desktop app
    const isDesktopApp = typeof window !== 'undefined' && window.process && window.process.type;

    if (isDesktopApp) {
       
        const { ipcRenderer } = require('electron');
        ipcRenderer.send('perform-native-task');
    } else {
        
        console.log("Running as a portfolio web demo.");
        alert("This feature simulates saving a file locally! Download the desktop version for full access.");
    }
});
startTimer();
