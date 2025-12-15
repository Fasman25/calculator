// CLI Trivia Game 

const readline = require("readline");

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Questions array
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "High Text Machine Language"
        ],
        answer: 1 // 0-based index: 1 (Hyper Text Markup Language)
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "JavaScript"],
        answer: 2 // 0-based index: 2 (JavaScript)
    },
    {
        question: "What keyword declares a constant in JavaScript?",
        options: ["var", "let", "const"],
        answer: 2 // 0-based index: 2 (const)
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerDisplayInterval;
let gameActive = true;

// ⏱ Start Timer
function startTimer() {
    if (timerDisplayInterval) clearInterval(timerDisplayInterval);

    timerDisplayInterval = setInterval(() => {
        timeLeft--;
        
        // Ensure we only write the time if rl.question is active or line is empty
        // The rl.write() method is a safe way to write to the output line managed by readline
        rl.write(null, {ctrl: true, name: 'u'}); // Clear the current line/input buffer
        rl.write(`⏱ Time Left: ${timeLeft}s `);

        if (timeLeft <= 0) {
            clearInterval(timerDisplayInterval);
            rl.write(null, {ctrl: true, name: 'u'}); // Final clear before printing
            console.log("\n⏰ Time's up!");
            endGame();
        }
    }, 1000);
}

// 🎮 Start Game
function startGame() {
    console.clear();
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 30;
    gameActive = true;

    console.log("\n🎉 Welcome to the CLI Trivia Game!");
    console.log("Answer the questions before time runs out!\n");

    // The timer will be started inside askQuestion
    askQuestion();
}

// ❓ Ask Questions
function askQuestion() {
    if (!gameActive) return;

    if (currentQuestionIndex >= questions.length) {
        clearInterval(timerDisplayInterval);
        endGame();
        return;
    }

    // Start timer for the new question immediately
    startTimer();

    // Clear the line (timer or previous prompt)
    rl.write(null, {ctrl: true, name: 'u'});
    
    const currentQuestion = questions[currentQuestionIndex];
    console.log(`\n${currentQuestion.question}`);

    // Display options
    currentQuestion.options.forEach((option, index) => {
        console.log(`${index + 1}. ${option}`);
    });

    // rl.question will now handle its own prompt line without fighting the timer
    rl.question("Your answer (1-3): ", handleAnswer);
}

// 🧠 Handle Answer
function handleAnswer(input) {
    if (!gameActive) return;

    // Stop timer while processing answer to prevent line corruption
    clearInterval(timerDisplayInterval);

    const userAnswer = parseInt(input) - 1;
    const correctAnswer = questions[currentQuestionIndex].answer;
    
    // Clear the current input line and cursor position managed by rl.question
    rl.write(null, {ctrl: true, name: 'u'});

    if (userAnswer === correctAnswer) {
        console.log("✅ Correct!");
        score++;
    } else {
        console.log("❌ Wrong!");
    }

    currentQuestionIndex++;
    askQuestion(); // Starts the timer again for the next question
}

// 🏁 End Game
function endGame() {
    gameActive = false;
    clearInterval(timerDisplayInterval); 

    console.log("\n🎯 Game Over!");
    console.log(`Your Score: ${score} / ${questions.length}`);

    // Show all questions played
    const results = questions.map((q, i) => `Q${i + 1}: ${q.question}`);
    console.log("\nQuestions Played:");
    results.forEach(q => console.log(q));

    // Ask to restart
    rl.question("\nDo you want to play again? (yes/no): ", answer => {
        if (answer.toLowerCase() === "yes") {
            timeLeft = 30; 
            startGame();
        } else {
            console.log("\nThanks for playing! Goodbye! 👋");
            rl.close();
        }
    });
}

// Start the game for the first time
startGame();