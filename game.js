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

    // Main background
    ctx.fillStyle = "#e9c99b";
    ctx.fillRect(0, 0, gameWidth, gameHeight);

    // Wooden floor
    ctx.fillStyle = "#9b6240";
    ctx.fillRect(0, 440, gameWidth, 60);

    // Floor lines
    ctx.strokeStyle = "#75452f";
    ctx.lineWidth = 3;

    for (let x = 0; x < gameWidth; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 440);
        ctx.lineTo(x, 500);
        ctx.stroke();
    }

    // Left wall decoration
    ctx.fillStyle = "#75445d";
    ctx.fillRect(20, 100, 100, 280);

    // Decorative thread lines
    for (let i = 0; i < 8; i++) {
        ctx.strokeStyle = [
            "#d94b4b",
            "#e6a23c",
            "#39a9a1",
            "#7545a5"
        ][i % 4];

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(30 + i * 11, 110);
        ctx.lineTo(30 + i * 11, 370);
        ctx.stroke();
    }

    // Right wall decoration
    ctx.fillStyle = "#75445d";
    ctx.fillRect(780, 100, 100, 280);

    // Window
    ctx.fillStyle = "#8ac6cf";
    ctx.fillRect(350, 80, 200, 100);

    ctx.strokeStyle = "#75452f";
    ctx.lineWidth = 8;
    ctx.strokeRect(350, 80, 200, 100);

    ctx.beginPath();
    ctx.moveTo(450, 80);
    ctx.lineTo(450, 180);
    ctx.moveTo(350, 130);
    ctx.lineTo(550, 130);
    ctx.stroke();

    // Window light
    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.fillRect(355, 85, 90, 40);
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