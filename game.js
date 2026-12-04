// LOOM POTENTIOMETER GAME

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameWidth = canvas.width;
const gameHeight = canvas.height;

// GAME STATE
let gameStarted = false;
let gameOver = false;
let score = 0;
let currentLevel = 1;
let timeLeft = 120;

// BACKGROUND
function drawBackground() {
    ctx.fillStyle = "#e9c99b";
    ctx.fillRect(0, 0, gameWidth, gameHeight);

    ctx.fillStyle = "#9b6240";
    ctx.fillRect(0, 440, gameWidth, 60);

    ctx.strokeStyle = "#75452f";
    ctx.lineWidth = 3;

    for (let x = 0; x < gameWidth; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 440);
        ctx.lineTo(x, 500);
        ctx.stroke();
    }

    ctx.fillStyle = "#75445d";
    ctx.fillRect(20, 100, 100, 280);

    const colors = ["#d94b4b", "#e6a23c", "#39a9a1", "#7545a5"];

    for (let i = 0; i < 8; i++) {
        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(30 + i * 11, 110);
        ctx.lineTo(30 + i * 11, 370);
        ctx.stroke();
    }

    ctx.fillStyle = "#75445d";
    ctx.fillRect(780, 100, 100, 280);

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
}

// TITLE
function drawTitle() {
    ctx.fillStyle = "#56334f";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("LOOM POTENTIOMETER", 450, 45);
}

// LOOM
function drawLoom() {
    ctx.fillStyle = "#75452f";
    ctx.fillRect(180, 200, 540, 25);
    ctx.fillRect(180, 385, 540, 25);
    ctx.fillRect(180, 200, 20, 210);
    ctx.fillRect(700, 200, 20, 210);

    const threadColors = [
        "#d94b4b",
        "#e6a23c",
        "#39a9a1",
        "#7545a5",
        "#f1d15a"
    ];

    for (let i = 0; i < 25; i++) {
        ctx.strokeStyle = threadColors[i % 5];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(210 + i * 20, 225);
        ctx.lineTo(210 + i * 20, 385);
        ctx.stroke();
    }

    for (let i = 0; i < 10; i++) {
        ctx.strokeStyle = "#b56d43";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(200, 240 + i * 15);
        ctx.lineTo(700, 240 + i * 15);
        ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.fillText("TAPESTRY LOOM", 450, 430);
}

// LEVEL 2 OBJECTS
const level2Nodes = [270, 360, 450, 540, 630];

const barriers = [
    { x: 250, y: 180, width: 90, height: 15, color: "red" },
    { x: 400, y: 280, width: 90, height: 15, color: "#f59e0b" },
    { x: 550, y: 180, width: 90, height: 15, color: "cyan" }
];

const barrierColors = ["red", "#f59e0b", "cyan"];
let barrierColorIndex = 0;
let lastBarrierChange = 0;

const tangledThreads = [
    { x: 320, y: 210, width: 100, height: 8 },
    { x: 470, y: 320, width: 120, height: 8 },
    { x: 580, y: 230, width: 8, height: 90 }
];

function drawLevel2Layout() {
    if (currentLevel !== 2) return;

    ctx.fillStyle = "#5b3a29";
    ctx.fillRect(200, 90, 500, 300);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.strokeRect(200, 90, 500, 300);

    // Level heading
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("LEVEL 2 - ADVANCED LOOM", 450, 95);

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(230, 150, 440, 12);

    ctx.fillStyle = "#facc15";
    ctx.fillRect(230, 250, 440, 12);

    ctx.fillStyle = "#fb7185";
    ctx.fillRect(230, 350, 440, 12);
}

function drawLevel2Nodes() {
    if (currentLevel !== 2) return;

    level2Nodes.forEach(function(nodeX, index) {
        ctx.beginPath();
        ctx.arc(nodeX, 335, 9, 0, Math.PI * 2);

        ctx.fillStyle = "#38bdf8";
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";

        ctx.fillText("Node " + (index + 1), nodeX, 290);
    });
}


function drawBarriers() {
    if (currentLevel !== 2) return;

    barriers.forEach(function(barrier) {
        ctx.fillStyle = barrier.color;
        ctx.fillRect(
            barrier.x,
            barrier.y,
            barrier.width,
            barrier.height
        );
    });
}

function updateBarriers() {
    if (currentLevel !== 2) return;

    const now = Date.now();

    if (now - lastBarrierChange >= 1000) {
        barrierColorIndex =
            (barrierColorIndex + 1) % barrierColors.length;

        barriers.forEach(function(barrier, index) {
            barrier.color =
                barrierColors[(barrierColorIndex + index) % 3];
        });

        lastBarrierChange = now;
    }
}

function drawTangledThreads() {
    if (currentLevel !== 2) return;

    tangledThreads.forEach(function(thread) {
        ctx.strokeStyle = "#3b1725";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(thread.x, thread.y);
        ctx.lineTo(
            thread.x + thread.width,
            thread.y + thread.height
        );
        ctx.stroke();
    });
}

// SHUTTLE
const shuttle = {
    x: 400,
    y: 295,
    width: 65,
    height: 22,
    color: "#8b4513"
};

function drawShuttle() {
    ctx.fillStyle = shuttle.color;

    ctx.beginPath();
    ctx.moveTo(shuttle.x, shuttle.y + 11);
    ctx.lineTo(shuttle.x + 12, shuttle.y);
    ctx.lineTo(shuttle.x + 53, shuttle.y);
    ctx.lineTo(shuttle.x + 65, shuttle.y + 11);
    ctx.lineTo(shuttle.x + 53, shuttle.y + 22);
    ctx.lineTo(shuttle.x + 12, shuttle.y + 22);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffd27d";
    ctx.fillRect(shuttle.x + 20, shuttle.y + 7, 25, 8);

    ctx.strokeStyle = "#42251b";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// POTENTIOMETER
const potentiometer = {
    x: 270,
    y: 335,
    width: 360,
    height: 18,
    nodeA: 270,
    nodeB: 630
};

function drawPotentiometer() {
    ctx.fillStyle = "#4a3b32";
    ctx.fillRect(270, 335, 360, 18);

    ctx.fillStyle = "#d6a45b";
    ctx.fillRect(275, 340, 350, 8);

    ctx.fillStyle = "#e74c3c";
    ctx.beginPath();
    ctx.arc(270, 344, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#3498db";
    ctx.beginPath();
    ctx.arc(630, 344, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.fillText("NODE A", 270, 325);
    ctx.fillText("NODE B", 630, 325);

    ctx.fillStyle = "#56334f";
    ctx.fillText("TWO-NODE POTENTIOMETER", 450, 380);
}

// WIPER
const wiper = {
    x: 450,
    y: 344,
    width: 24,
    height: 35,
    speed: 2
};

function drawWiper() {
    ctx.fillStyle = "#333333";
    ctx.fillRect(wiper.x - 3, wiper.y - 18, 6, 22);

    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(
        wiper.x - wiper.width / 2,
        wiper.y,
        wiper.width,
        wiper.height
    );

    ctx.strokeStyle = "#56334f";
    ctx.lineWidth = 2;
    ctx.strokeRect(
        wiper.x - wiper.width / 2,
        wiper.y,
        wiper.width,
        wiper.height
    );

    ctx.fillStyle = "#56334f";
    ctx.font = "bold 13px Arial";
    ctx.fillText("WIPER", wiper.x, 405);
}

// MOTORS
const motorA = {
    x: 300,
    y: 125,
    width: 110,
    height: 65,
    voltage: 0
};

const motorB = {
    x: 490,
    y: 125,
    width: 110,
    height: 65,
    voltage: 0
};

function drawMotor(motor, name, color) {
    ctx.fillStyle = color;
    ctx.fillRect(motor.x, motor.y, motor.width, motor.height);

    ctx.strokeStyle = "#42251b";
    ctx.lineWidth = 3;
    ctx.strokeRect(motor.x, motor.y, motor.width, motor.height);

    ctx.fillStyle = "#f8e6c5";
    ctx.beginPath();
    ctx.arc(
        motor.x + motor.width / 2,
        motor.y + motor.height / 2,
        15,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.fillText(name, motor.x + motor.width / 2, motor.y - 10);
}

function drawMotors() {
    drawMotor(motorA, "MOTOR A", "#b94b4b");
    drawMotor(motorB, "MOTOR B", "#347eaa");
}

// VOLTAGE CALCULATION
function updateVoltage() {
    let position =
        (wiper.x - potentiometer.nodeA) /
        (potentiometer.nodeB - potentiometer.nodeA);

    position = Math.max(0, Math.min(1, position));

    motorA.voltage = (1 - position) * 12;
    motorB.voltage = position * 12;
}

function drawVoltage() {
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px Arial";

    ctx.fillText(
        "Voltage: " + motorA.voltage.toFixed(1) + " V",
        355,
        215
    );

    ctx.fillText(
        "Voltage: " + motorB.voltage.toFixed(1) + " V",
        545,
        215
    );

    ctx.fillStyle = "#56334f";
    ctx.font = "bold 15px Arial";
    ctx.fillText("Total Voltage: 12 V", 450, 250);
}

// TARGET VOLTAGE
const targetVoltageA = 8;
const targetVoltageB = 4;

const level1Objective = {
    voltageA: 8,
    voltageB: 4,
    completed: false
};

// CHECK VOLTAGE
function checkVoltage() {
    updateVoltage();

    const differenceA = Math.abs(motorA.voltage - targetVoltageA);
    const differenceB = Math.abs(motorB.voltage - targetVoltageB);

    if (differenceA <= 0.5 && differenceB <= 0.5) {
        level1Objective.completed = true;

        currentLevel = 2;
        gameOver = false;

        document.getElementById("level").textContent = currentLevel;

        shuttle.x = 220;
        shuttle.y = 230;

        lastBarrierChange = Date.now();

        document.getElementById("message").textContent =
            "Level 1 Completed! Welcome to Level 2. Avoid barriers and tangled threads!";
    } else {
        document.getElementById("message").textContent =
            "Not correct! Adjust the wiper and try again.";
    }
}

// KEYBOARD CONTROLS
const keys = {};

document.addEventListener("keydown", function(event) {
    const key = event.key.toLowerCase();
    keys[key] = true;

    if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        event.preventDefault();
    }
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});

// MOVE SHUTTLE
function moveShuttle() {
    if (keys["arrowleft"] || keys["a"]) shuttle.x -= 5;
    if (keys["arrowright"] || keys["d"]) shuttle.x += 5;
    if (keys["arrowup"] || keys["w"]) shuttle.y -= 5;
    if (keys["arrowdown"] || keys["s"]) shuttle.y += 5;

    shuttle.x = Math.max(200, Math.min(635, shuttle.x));
    shuttle.y = Math.max(225, Math.min(363, shuttle.y));
}

// MOVE WIPER WITH J AND L
function moveWiper() {
    if (keys["j"]) {
        wiper.x -= wiper.speed;
    }

    if (keys["l"]) {
        wiper.x += wiper.speed;
    }

    wiper.x = Math.max(270, Math.min(630, wiper.x));

    // Exact target position for 8V and 4V
    if (Math.abs(wiper.x - 390) <= 1) {
        wiper.x = 390;
    }
}

// THREAD COLLISION
function checkThreadCollision() {
    if (currentLevel !== 2 || gameOver) return;

    tangledThreads.forEach(function(thread) {
        const collision =
            shuttle.x < thread.x + thread.width &&
            shuttle.x + shuttle.width > thread.x &&
            shuttle.y < thread.y + thread.height &&
            shuttle.y + shuttle.height > thread.y;

        if (collision) {
            gameOver = true;
            document.getElementById("message").textContent =
                "Game Over! Shuttle touched a tangled thread. Press RESTART.";
        }
    });
}

// MOUSE CONTROLS FOR SHUTTLE
let isDragging = false;

function getMousePosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
    };
}

canvas.addEventListener("pointerdown", function(event) {
    if (!gameStarted || gameOver) return;

    const mouse = getMousePosition(event);

    if (
        mouse.x >= shuttle.x &&
        mouse.x <= shuttle.x + shuttle.width &&
        mouse.y >= shuttle.y &&
        mouse.y <= shuttle.y + shuttle.height
    ) {
        isDragging = true;
        canvas.setPointerCapture(event.pointerId);
    }
});

canvas.addEventListener("pointermove", function(event) {
    if (!isDragging) return;

    const mouse = getMousePosition(event);

    shuttle.x = mouse.x - shuttle.width / 2;
    shuttle.y = mouse.y - shuttle.height / 2;

    shuttle.x = Math.max(200, Math.min(635, shuttle.x));
    shuttle.y = Math.max(225, Math.min(363, shuttle.y));
});

canvas.addEventListener("pointerup", function() {
    isDragging = false;
});

canvas.addEventListener("pointercancel", function() {
    isDragging = false;
});

// GAME LOOP
function gameLoop() {
    if (!gameStarted || gameOver) return;

    moveShuttle();
    moveWiper();
    checkThreadCollision();
    updateBarriers();
    drawGame();

    requestAnimationFrame(gameLoop);
}

// DRAW GAME
function drawGame() {
    drawBackground();
    drawLevel2Layout();
    drawLevel2Nodes();
    drawBarriers();
    drawTangledThreads();
    drawTitle();
    drawLoom();
    drawMotors();
    drawPotentiometer();
    updateVoltage();
    drawVoltage();
    drawWiper();
    drawShuttle();
}

// START BUTTON
const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", function() {
    if (gameStarted) return;

    gameStarted = true;
    gameOver = false;

    document.getElementById("message").textContent =
        "Use J and L keys to adjust the wiper. Target: A = 8V, B = 4V.";

    gameLoop();
});

// RESTART BUTTON
const restartButton = document.getElementById("restartBtn");

restartButton.addEventListener("click", function() {
    gameStarted = false;
    gameOver = false;
    score = 0;
    currentLevel = 1;
    timeLeft = 120;

    shuttle.x = 400;
    shuttle.y = 295;
    wiper.x = 450;

    level1Objective.completed = false;

    document.getElementById("score").textContent = score;
    document.getElementById("level").textContent = currentLevel;
    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("message").textContent =
        "Press START GAME to begin weaving!";

    drawGame();
});

// CHECK BUTTON
const checkButton = document.getElementById("checkBtn");

checkButton.addEventListener("click", function() {
    if (!gameStarted || gameOver) return;
    checkVoltage();
});

// LEVEL 1 OBJECTIVE
function showLevel1Objective() {
    if (currentLevel === 1) {
        document.getElementById("message").textContent =
            "Level 1: Adjust the wiper to get Motor A = 8V and Motor B = 4V!";
    }
}

// INITIAL SCREEN
drawGame();