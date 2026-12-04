// Loom Potentiometer Game

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game dimensions
const gameWidth = canvas.width;
const gameHeight = canvas.height;

// Game state
let gameStarted = false;
let gameOver = false;
let score = 0;
let currentLevel = 1;
let timeLeft = 120;

// Background color
const backgroundColor = "#e9c99b";

// Draw game background
function drawBackground() {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, gameWidth, gameHeight);
}

// Draw game title
function drawTitle() {
    ctx.fillStyle = "#56334f";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
        "LOOM POTENTIOMETER",
        gameWidth / 2,
        45
    );
}

// Draw game screen
function drawGame() {
    drawBackground();
    drawTitle();
}

// Start game button
const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", function() {
    gameStarted = true;
    gameOver = false;

    document.getElementById("message").textContent =
        "Welcome to the Tapestry Weaving Loft!";
    
    drawGame();
});

// Restart button
const restartButton = document.getElementById("restartBtn");

restartButton.addEventListener("click", function() {
    gameStarted = false;
    gameOver = false;
    score = 0;
    currentLevel = 1;
    timeLeft = 120;

    document.getElementById("score").textContent = score;
    document.getElementById("level").textContent = currentLevel;
    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("message").textContent =
        "Press START GAME to begin weaving!";

    drawGame();
});

// Initial screen
drawGame();