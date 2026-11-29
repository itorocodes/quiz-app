console.log("quiz.js loaded");
const questions = [
    { question: "What is the capital of Nigeria?", answer: "abuja" },
    { question: "What gas do plants absorb during photosynthesis?", answer: "carbon dioxide" },
    { question: "What is the basic unit of life?", answer: "cell" },
    { question: "Which organ pumps blood around the body?", answer: "heart" },
    { question: "What is the chemical formula for water?", answer: "h2o" },
    { question: "What is the largest planet in our solar system?", answer: "jupiter" },
    { question: "How many continents are there?", answer: "7" },
    { question: "Which animal is called the king of the jungle?", answer: "lion" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is the largest animal on Earth?", answer: "blue whale" },
    { question: "What is the fastest land animal?", answer: "cheetah" }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 180; // 3 minutes
let timerId = null;
let quizFinished = false;

const questionElement = document.getElementById("question");
const answerInput = document.getElementById("answer");
const button = document.getElementById("main-btn");
const note = document.querySelector(".note");
let timerElement = document.getElementById("timer");
if (!timerElement) {
    timerElement = document.createElement("p");
    timerElement.id = "timer";
    questionElement.parentNode.insertBefore(timerElement, questionElement);
}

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

function showQuestion() {
    questionElement.textContent =
        `Question ${currentQuestion + 1}: ${questions[currentQuestion].question}`;

    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.style.display = "block";

    note.style.display = "block";
    button.textContent = "Next Question";
}

button.addEventListener("click", function () {
    if (quizFinished) return;

    const userAnswer = answerInput.value.trim();
    if (userAnswer === "") return;

    if (userAnswer.toLowerCase() === questions[currentQuestion].answer.toLowerCase()) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showFinalScore(false);
    }
});

function showFinalScore(timeUp) {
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
startTimer();
