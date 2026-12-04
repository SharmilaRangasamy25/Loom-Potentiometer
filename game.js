// LOOM POTENTIOMETER GAME

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameWidth = canvas.width;
const gameHeight = canvas.height;

// HTML elements
const levelElement = document.getElementById("level");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const messageElement = document.getElementById("message");

const startButton = document.getElementById("startBtn");
const restartButton = document.getElementById("restartBtn");
const checkButton = document.getElementById("checkBtn");

// Game variables
let gameStarted = false;
let gameOver = false;
let gameWon = false;

let score = 0;
let currentLevel = 1;
let timeLeft = 120;

let lastTimeUpdate = 0;
let animationId = null;

// Keyboard controls
const keys = {};

// Potentiometer
const potentiometer = {
    nodeA: 270,
    nodeB: 630
};

const wiper = {
    x: 450,
    y: 344,
    speed: 3
};

// Motor voltage
const motorA = {
    voltage: 6
};

const motorB = {
    voltage: 6
};

const targetVoltageA = 8;
const targetVoltageB = 4;

// Shuttle
const shuttle = {
    x: 80,
    y: 250,
    width: 28,
    height: 24,
    speed: 4
};

// Level 2 nodes
const nodes = [
    { x: 200, y: 100, collected: false },
    { x: 400, y: 100, collected: false },
    { x: 700, y: 100, collected: false },
    { x: 250, y: 420, collected: false },
    { x: 700, y: 420, collected: false }
];

// Barriers
const barriers = [
    { x: 300, y: 175, width: 180, height: 20 },
    { x: 550, y: 280, width: 200, height: 20 },
    { x: 100, y: 320, width: 150, height: 20 }
];

// Tangled threads
const tangledThreads = [
    { x: 500, y: 70, width: 35, height: 75 },
    { x: 350, y: 350, width: 70, height: 35 },
    { x: 780, y: 200, width: 35, height: 65 }
];

// ----------------------------------
// BACKGROUND
// ----------------------------------

function drawBackground() {
    ctx.fillStyle = "#e9c99b";
    ctx.fillRect(0, 0, gameWidth, gameHeight);

    ctx.strokeStyle = "rgba(120, 75, 35, 0.15)";
    ctx.lineWidth = 1;

    for (let x = 0; x < gameWidth; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, gameHeight);
        ctx.stroke();
    }

    for (let y = 0; y < gameHeight; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(gameWidth, y);
        ctx.stroke();
    }
}

// ----------------------------------
// TEXT
// ----------------------------------

function drawText(text, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText(text, x, y);
}

// ----------------------------------
// LEVEL 1 - POTENTIOMETER
// ----------------------------------

function drawLevelOne() {
    drawBackground();

    drawText("LEVEL 1 - CONTROL VOLTAGE", 450, 45, 24, "#593b2d");

    // Loom
    ctx.fillStyle = "#81512f";
    ctx.fillRect(150, 100, 600, 12);
    ctx.fillRect(150, 380, 600, 12);

    ctx.fillStyle = "#a66c3d";
    ctx.fillRect(150, 100, 18, 292);
    ctx.fillRect(732, 100, 18, 292);

    // Threads
    ctx.strokeStyle = "#8b5e3c";
    ctx.lineWidth = 2;

    for (let x = 180; x <= 720; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 112);
        ctx.lineTo(x, 380);
        ctx.stroke();
    }

    // Potentiometer line
    ctx.strokeStyle = "#3d3430";
    ctx.lineWidth = 8;

    ctx.beginPath();
    ctx.moveTo(potentiometer.nodeA, 344);
    ctx.lineTo(potentiometer.nodeB, 344);
    ctx.stroke();

    // Node A
    ctx.fillStyle = "#d94b3d";
    ctx.beginPath();
    ctx.arc(potentiometer.nodeA, 344, 13, 0, Math.PI * 2);
    ctx.fill();

    drawText("A", potentiometer.nodeA, 320, 18, "#593b2d");

    // Node B
    ctx.fillStyle = "#3278c5";
    ctx.beginPath();
    ctx.arc(potentiometer.nodeB, 344, 13, 0, Math.PI * 2);
    ctx.fill();

    drawText("B", potentiometer.nodeB, 320, 18, "#593b2d");

    // Wiper
    ctx.fillStyle = "#242424";
    ctx.beginPath();
    ctx.arc(wiper.x, wiper.y, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wiper.x, wiper.y + 15);
    ctx.lineTo(wiper.x, 344);
    ctx.stroke();

    drawText("WIPER", wiper.x, 290, 14, "#593b2d");

    // Voltage display
    drawVoltage();

    drawText("Press J and L to adjust the wiper", 450, 450, 17, "#593b2d");
    drawText("Target: A = 8V     B = 4V", 450, 480, 18, "#593b2d");
}

// ----------------------------------
// VOLTAGE CALCULATION
// ----------------------------------

function updateVoltage() {
    let position =
        (wiper.x - potentiometer.nodeA) /
        (potentiometer.nodeB - potentiometer.nodeA);

    position = Math.max(0, Math.min(1, position));

    motorA.voltage = (1 - position) * 12;
    motorB.voltage = position * 12;
}

function drawVoltage() {
    updateVoltage();

    ctx.fillStyle = "#38253c";
    ctx.fillRect(300, 135, 300, 100);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 21px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "Motor A: " + motorA.voltage.toFixed(1) + " V",
        450,
        175
    );

    ctx.fillText(
        "Motor B: " + motorB.voltage.toFixed(1) + " V",
        450,
        210
    );
}

// ----------------------------------
// LEVEL 2 - LOOM SHUTTLE
// ----------------------------------

function drawLevelTwo() {
    drawBackground();

    drawText("LEVEL 2 - COLLECT ALL 5 NODES", 450, 40, 24, "#593b2d");

    // Loom frame
    ctx.fillStyle = "#81512f";
    ctx.fillRect(40, 65, 820, 12);
    ctx.fillRect(40, 465, 820, 12);
    ctx.fillRect(40, 65, 12, 412);
    ctx.fillRect(848, 65, 12, 412);

    // Vertical threads
    ctx.strokeStyle = "rgba(110, 65, 35, 0.35)";
    ctx.lineWidth = 2;

    for (let x = 70; x < 850; x += 25) {
        ctx.beginPath();
        ctx.moveTo(x, 78);
        ctx.lineTo(x, 465);
        ctx.stroke();
    }

    // Nodes
    nodes.forEach(function(node) {
        if (!node.collected) {
            ctx.fillStyle = "#facc15";
            ctx.beginPath();
            ctx.arc(node.x, node.y, 14, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#8a5b00";
            ctx.lineWidth = 3;
            ctx.stroke();

            drawText("★", node.x, node.y + 6, 16, "#593b2d");
        }
    });

    // Barriers
    barriers.forEach(function(barrier) {
        ctx.fillStyle = "#b23b35";
        ctx.fillRect(
            barrier.x,
            barrier.y,
            barrier.width,
            barrier.height
        );

        ctx.strokeStyle = "#70221e";
        ctx.lineWidth = 3;
        ctx.strokeRect(
            barrier.x,
            barrier.y,
            barrier.width,
            barrier.height
        );
    });

    // Tangled threads
    tangledThreads.forEach(function(thread) {
        ctx.fillStyle = "#603a75";
        ctx.fillRect(
            thread.x,
            thread.y,
            thread.width,
            thread.height
        );

        ctx.strokeStyle = "#351c48";
        ctx.lineWidth = 3;
        ctx.strokeRect(
            thread.x,
            thread.y,
            thread.width,
            thread.height
        );

        ctx.strokeStyle = "#f4d7ff";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(thread.x, thread.y);
        ctx.lineTo(
            thread.x + thread.width,
            thread.y + thread.height
        );
        ctx.stroke();
    });

    // Shuttle
    ctx.fillStyle = "#1769aa";
    ctx.fillRect(
        shuttle.x,
        shuttle.y,
        shuttle.width,
        shuttle.height
    );

    ctx.strokeStyle = "#083d68";
    ctx.lineWidth = 3;
    ctx.strokeRect(
        shuttle.x,
        shuttle.y,
        shuttle.width,
        shuttle.height
    );

    drawText("SHUTTLE", shuttle.x + 14, shuttle.y - 10, 12, "#593b2d");

    const collectedCount = nodes.filter(function(node) {
        return node.collected;
    }).length;

    drawText(
        "Nodes Collected: " + collectedCount + " / 5",
        450,
        495,
        17,
        "#593b2d"
    );
}

// ----------------------------------
// MOVE WIPER
// ----------------------------------

function moveWiper() {
    if (keys["j"]) {
        wiper.x -= wiper.speed;
    }

    if (keys["l"]) {
        wiper.x += wiper.speed;
    }

    wiper.x = Math.max(
        potentiometer.nodeA,
        Math.min(potentiometer.nodeB, wiper.x)
    );

    updateVoltage();
}

// ----------------------------------
// MOVE SHUTTLE
// ----------------------------------

function moveShuttle() {
    let dx = 0;
    let dy = 0;

    if (keys["arrowleft"] || keys["a"]) dx -= 1;
    if (keys["arrowright"] || keys["d"]) dx += 1;
    if (keys["arrowup"] || keys["w"]) dy -= 1;
    if (keys["arrowdown"] || keys["s"]) dy += 1;

    if (dx !== 0 && dy !== 0) {
        dx *= 0.707;
        dy *= 0.707;
    }

    shuttle.x += dx * shuttle.speed;
    shuttle.y += dy * shuttle.speed;

    shuttle.x = Math.max(
        52,
        Math.min(gameWidth - shuttle.width - 52, shuttle.x)
    );

    shuttle.y = Math.max(
        78,
        Math.min(gameHeight - shuttle.height - 35, shuttle.y)
    );
}

// ----------------------------------
// NODE COLLECTION
// ----------------------------------

function checkNodeCollection() {
    nodes.forEach(function(node) {
        if (node.collected) return;

        const centerX = shuttle.x + shuttle.width / 2;
        const centerY = shuttle.y + shuttle.height / 2;

        const dx = centerX - node.x;
        const dy = centerY - node.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 25) {
            node.collected = true;
            score += 10;
            scoreElement.textContent = score;

            messageElement.textContent = "Great! You collected a node!";
        }
    });

    const allCollected = nodes.every(function(node) {
        return node.collected;
    });

    if (allCollected && !gameWon) {
        gameWon = true;
        gameOver = true;

        score += 50;
        scoreElement.textContent = score;

        messageElement.textContent = "Congratulations! You completed the Loom Game!";
    }
}

// ----------------------------------
// COLLISION DETECTION
// ----------------------------------

function rectanglesOverlap(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function checkCollision() {
    for (let barrier of barriers) {
        if (rectanglesOverlap(shuttle, barrier)) {
            endGame("You hit a barrier!");
            return;
        }
    }

    for (let thread of tangledThreads) {
        if (rectanglesOverlap(shuttle, thread)) {
            endGame("You touched tangled threads!");
            return;
        }
    }
}

// ----------------------------------
// END GAME
// ----------------------------------

function endGame(message) {
    if (gameOver) return;

    gameOver = true;
    gameWon = false;

    messageElement.textContent = message;
}

// ----------------------------------
// VOLTAGE CHECK BUTTON
// ----------------------------------

function checkVoltage() {
    if (!gameStarted) {
        messageElement.textContent = "First click START GAME!";
        return;
    }

    if (gameOver) return;

    if (currentLevel !== 1) {
        messageElement.textContent = "Level 2 is already unlocked!";
        return;
    }

    updateVoltage();

    const differenceA = Math.abs(
        motorA.voltage - targetVoltageA
    );

    const differenceB = Math.abs(
        motorB.voltage - targetVoltageB
    );

    if (differenceA <= 0.5 && differenceB <= 0.5) {
        currentLevel = 2;

        levelElement.textContent = currentLevel;

        score += 20;
        scoreElement.textContent = score;

        shuttle.x = 80;
        shuttle.y = 250;

        messageElement.textContent =
            "Excellent! Level 1 completed. Collect all 5 nodes in Level 2!";

        drawGame();
    } else {
        messageElement.textContent =
            "Incorrect voltage! Adjust wiper until A = 8V and B = 4V.";
    }
}

// ----------------------------------
// TIMER
// ----------------------------------

function updateTimer(timestamp) {
    if (timestamp - lastTimeUpdate >= 1000) {
        timeLeft--;
        timerElement.textContent = timeLeft;
        lastTimeUpdate = timestamp;

        if (timeLeft <= 0) {
            timeLeft = 0;
            timerElement.textContent = 0;
            endGame("Time is over!");
        }
    }
}

// ----------------------------------
// DRAW END SCREEN
// ----------------------------------

function drawEndScreen() {
    ctx.fillStyle = "rgba(20, 15, 25, 0.85)";
    ctx.fillRect(0, 0, gameWidth, gameHeight);

    if (gameWon) {
        drawText("YOU WIN!", 450, 220, 55, "#ffe066");
        drawText("All 5 nodes collected!", 450, 270, 25, "#ffffff");
    } else {
        drawText("YOU LOSE!", 450, 220, 55, "#ff7777");
        drawText("Better luck next time!", 450, 270, 25, "#ffffff");
    }

    drawText("Click RESTART to play again", 450, 330, 20, "#ffffff");
}

// ----------------------------------
// DRAW GAME
// ----------------------------------

function drawGame() {
    if (currentLevel === 1) {
        drawLevelOne();
    } else {
        drawLevelTwo();
    }

    if (gameOver) {
        drawEndScreen();
    }
}

// ----------------------------------
// GAME LOOP
// ----------------------------------

function gameLoop(timestamp) {
    if (!gameStarted || gameOver) return;

    updateTimer(timestamp);

    if (gameOver) {
        drawGame();
        return;
    }

    if (currentLevel === 1) {
        moveWiper();
    } else {
        moveShuttle();
        checkNodeCollection();

        if (!gameOver) {
            checkCollision();
        }
    }

    drawGame();

    if (!gameOver) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

// ----------------------------------
// START GAME
// ----------------------------------

startButton.addEventListener("click", function() {
    if (gameStarted && !gameOver) {
        messageElement.textContent = "Game is already running!";
        return;
    }

    if (gameOver) {
        messageElement.textContent = "Click RESTART to play again!";
        return;
    }

    if (!gameStarted) {
        gameStarted = true;
        lastTimeUpdate = 0;

        messageElement.textContent =
            "Game started! Use J and L to adjust the wiper.";

        animationId = requestAnimationFrame(gameLoop);
    }
});

// ----------------------------------
// CHECK BUTTON
// ----------------------------------

checkButton.addEventListener("click", checkVoltage);

// ----------------------------------
// RESTART GAME
// ----------------------------------

restartButton.addEventListener("click", function() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }

    gameStarted = false;
    gameOver = false;
    gameWon = false;

    score = 0;
    currentLevel = 1;
    timeLeft = 120;

    lastTimeUpdate = 0;
    animationId = null;

    wiper.x = 450;

    motorA.voltage = 6;
    motorB.voltage = 6;

    shuttle.x = 80;
    shuttle.y = 250;

    nodes.forEach(function(node) {
        node.collected = false;
    });

    for (let key in keys) {
        keys[key] = false;
    }

    levelElement.textContent = 1;
    scoreElement.textContent = 0;
    timerElement.textContent = 120;

    messageElement.textContent =
        "Press START GAME to begin weaving!";

    drawGame();
});

// ----------------------------------
// KEYBOARD EVENTS
// ----------------------------------

document.addEventListener("keydown", function(event) {
    const key = event.key.toLowerCase();

    if (
        key === "arrowup" ||
        key === "arrowdown" ||
        key === "arrowleft" ||
        key === "arrowright"
    ) {
        event.preventDefault();
    }

    keys[key] = true;
});

document.addEventListener("keyup", function(event) {
    const key = event.key.toLowerCase();
    keys[key] = false;
});

// ----------------------------------
// INITIAL GAME SCREEN
// ----------------------------------

drawGame();