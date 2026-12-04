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
function drawLoom() {

    // Loom top wooden bar
    ctx.fillStyle = "#75452f";
    ctx.fillRect(180, 200, 540, 25);

    // Loom bottom wooden bar
    ctx.fillRect(180, 385, 540, 25);

    // Left wooden support
    ctx.fillRect(180, 200, 20, 210);

    // Right wooden support
    ctx.fillRect(700, 200, 20, 210);

    // Vertical warp threads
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

    // Horizontal weft threads
    for (let i = 0; i < 10; i++) {

        ctx.strokeStyle = "#b56d43";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(200, 240 + i * 15);
        ctx.lineTo(700, 240 + i * 15);
        ctx.stroke();
    }

    // Loom labels
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("TAPESTRY LOOM", 450, 430);
}

function drawLevel2Layout() {
    if (currentLevel === 2) {
        ctx.fillStyle = "#5b3a29";
        ctx.fillRect(200, 90, 500, 300);

        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 4;
        ctx.strokeRect(200, 90, 500, 300);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 20px Arial";
        ctx.fillText("LEVEL 2 - ADVANCED LOOM", 330, 115);

        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(230, 150, 440, 12);

        ctx.fillStyle = "#facc15";
        ctx.fillRect(230, 250, 440, 12);

        ctx.fillStyle = "#fb7185";
        ctx.fillRect(230, 350, 440, 12);
    }
}

function drawLevel2Nodes() {
    if (currentLevel === 2) {
        level2Nodes.forEach(function(nodeX, index) {
            ctx.beginPath();
            ctx.arc(nodeX, 335, 9, 0, Math.PI * 2);

            ctx.fillStyle = "#38bdf8";
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.font = "12px Arial";
            ctx.fillText("Node " + (index + 1), nodeX - 22, 315);
        });
    }
}

function drawBarriers() {
    if (currentLevel === 2) {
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
}

function updateBarriers() {
    if (currentLevel !== 2) return;

    const now = Date.now();

    if (now - lastBarrierChange >= 1000) {
        barrierColorIndex =
            (barrierColorIndex + 1) % barrierColors.length;

        barriers.forEach(function(barrier, index) {
            barrier.color = barrierColors[
                (barrierColorIndex + index) % barrierColors.length
            ];
        });

        lastBarrierChange = now;
    }
}

function drawTangledThreads() {
    if (currentLevel === 2) {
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
}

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

// Weaving shuttle properties
const shuttle = {
    x: 400,
    y: 295,
    width: 65,
    height: 22,
    color: "#8b4513"
};

// Draw weaving shuttle
function drawShuttle() {

    // Shuttle body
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

    // Shuttle center
    ctx.fillStyle = "#ffd27d";
    ctx.fillRect(
        shuttle.x + 20,
        shuttle.y + 7,
        25,
        8
    );

    // Shuttle outline
    ctx.strokeStyle = "#42251b";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Potentiometer properties
const potentiometer = {
    x: 270,
    y: 335,
    width: 360,
    height: 18,
    nodeA: 270,
    nodeB: 630
};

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

// Draw two-node potentiometer
function drawPotentiometer() {

    // Main potentiometer base
    ctx.fillStyle = "#4a3b32";
    ctx.fillRect(
        potentiometer.x,
        potentiometer.y,
        potentiometer.width,
        potentiometer.height
    );

    // Resistance track
    ctx.fillStyle = "#d6a45b";
    ctx.fillRect(
        potentiometer.x + 5,
        potentiometer.y + 5,
        potentiometer.width - 10,
        8
    );

    // Node A
    ctx.fillStyle = "#e74c3c";
    ctx.beginPath();
    ctx.arc(
        potentiometer.nodeA,
        potentiometer.y + 9,
        10,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Node B
    ctx.fillStyle = "#3498db";
    ctx.beginPath();
    ctx.arc(
        potentiometer.nodeB,
        potentiometer.y + 9,
        10,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Node labels
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";

    ctx.fillText("NODE A", potentiometer.nodeA, 325);
    ctx.fillText("NODE B", potentiometer.nodeB, 325);

    ctx.fillStyle = "#56334f";
    ctx.fillText("TWO-NODE POTENTIOMETER", 450, 380);
}

// Wiper contact properties
const wiper = {
    x: 450,
    y: 344,
    width: 24,
    height: 35,
    speed: 4
};

// Draw wiper contact
function drawWiper() {

    // Wiper stem
    ctx.fillStyle = "#333333";
    ctx.fillRect(
        wiper.x - 3,
        wiper.y - 18,
        6,
        22
    );

    // Wiper handle
    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(
        wiper.x - wiper.width / 2,
        wiper.y,
        wiper.width,
        wiper.height
    );

    // Wiper border
    ctx.strokeStyle = "#56334f";
    ctx.lineWidth = 2;
    ctx.strokeRect(
        wiper.x - wiper.width / 2,
        wiper.y,
        wiper.width,
        wiper.height
    );

    // Wiper label
    ctx.fillStyle = "#56334f";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.fillText("WIPER", wiper.x, 405);
}

// Twin motor properties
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

// Draw one motor
function drawMotor(motor, name, color) {

    // Motor body
    ctx.fillStyle = color;
    ctx.fillRect(
        motor.x,
        motor.y,
        motor.width,
        motor.height
    );

    // Motor border
    ctx.strokeStyle = "#42251b";
    ctx.lineWidth = 3;
    ctx.strokeRect(
        motor.x,
        motor.y,
        motor.width,
        motor.height
    );

    // Motor center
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

    // Motor label
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
        name,
        motor.x + motor.width / 2,
        motor.y - 10
    );
}

// Draw both motors
function drawMotors() {

    drawMotor(motorA, "MOTOR A", "#b94b4b");

    drawMotor(motorB, "MOTOR B", "#347eaa");
}

// Calculate voltage distribution
function updateVoltage() {

    let position = (wiper.x - potentiometer.nodeA) /
        (potentiometer.nodeB - potentiometer.nodeA);

    // Keep position between 0 and 1
    position = Math.max(0, Math.min(1, position));

    // Divide total voltage between motors
    motorA.voltage = (1 - position) * 12;
    motorB.voltage = position * 12;
}

// Display motor voltage
function drawVoltage() {

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "Voltage: " + motorA.voltage.toFixed(1) + " V",
        motorA.x + motorA.width / 2,
        215
    );

    ctx.fillText(
        "Voltage: " + motorB.voltage.toFixed(1) + " V",
        motorB.x + motorB.width / 2,
        215
    );

    // Total voltage
    ctx.fillStyle = "#56334f";
    ctx.font = "bold 15px Arial";

    ctx.fillText(
        "Total Voltage: 12 V",
        450,
        250
    );
}

// Required voltage targets
const targetVoltageA = 8;
const targetVoltageB = 4;

const level1Objective = {
    voltageA: 8,
    voltageB: 4,
    completed: false
};

// Check voltage accuracy
function checkVoltage() {

    updateVoltage();

    const message = document.getElementById("message");

    const differenceA = Math.abs(
        motorA.voltage - targetVoltageA
    );

    const differenceB = Math.abs(
        motorB.voltage - targetVoltageB
    );

    
    if (differenceA <= 0.5 && differenceB <= 0.5) {
    level1Objective.completed = true;
    gameOver = true;

    document.getElementById("message").textContent =
        "Congratulations! Level 1 Completed!";
    } else {
     document.getElementById("message").textContent =
        "Not correct! Adjust the wiper and try again.";
    }

}

const keys = {};

document.addEventListener("keydown", function(event) {

    keys[event.key] = true;

    if ([
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ].includes(event.key)) {
        event.preventDefault();
    }
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});


// Shuttle movement settings
const shuttleSpeed = 5;

// Move shuttle
function moveShuttle() {

    if (keys["ArrowLeft"] || keys["a"]) {
        shuttle.x -= shuttleSpeed;
    }

    if (keys["ArrowRight"] || keys["d"]) {
        shuttle.x += shuttleSpeed;
    }

    if (keys["ArrowUp"] || keys["w"]) {
        shuttle.y -= shuttleSpeed;
    }

    if (keys["ArrowDown"] || keys["s"]) {
        shuttle.y += shuttleSpeed;
    }

    // Keep shuttle inside loom
    if (shuttle.x < 200) {
        shuttle.x = 200;
    }

    if (shuttle.x + shuttle.width > 700) {
        shuttle.x = 700 - shuttle.width;
    }

    if (shuttle.y < 225) {
        shuttle.y = 225;
    }

    if (shuttle.y + shuttle.height > 385) {
        shuttle.y = 385 - shuttle.height;
    }
}

let isDragging = false;

// Get mouse position on canvas
function getMousePosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
    };
}

// Start dragging shuttle
canvas.addEventListener("pointerdown", function(event) {

    if (!gameStarted || gameOver) {
        return;
    }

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

// Move shuttle using mouse
canvas.addEventListener("pointermove", function(event) {

    if (!isDragging) {
        return;
    }

    const mouse = getMousePosition(event);

    shuttle.x = mouse.x - shuttle.width / 2;
    shuttle.y = mouse.y - shuttle.height / 2;

    // Keep shuttle inside loom
    shuttle.x = Math.max(200, Math.min(635, shuttle.x));
    shuttle.y = Math.max(225, Math.min(363, shuttle.y));

});

// Stop dragging
canvas.addEventListener("pointerup", function() {
    isDragging = false;
});

canvas.addEventListener("pointercancel", function() {
    isDragging = false;
});


// Continuous game loop
function gameLoop() {

    if (!gameStarted || gameOver) {
        return;
    }

    moveShuttle();
    checkThreadCollision();
    drawGame();

    requestAnimationFrame(gameLoop);
}


// Draw game screen
function drawGame() {
    drawBackground();
    drawLevel2Layout();
    drawLevel2Nodes();
    drawBarriers();
    updateBarriers();
    drawTangledThreads();
    drawTitle();
    updateVoltage();
    drawMotors();
    drawVoltage();
    drawLoom();
    drawPotentiometer();
    drawWiper();
    drawShuttle();
}

// Start game button
const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", function() {

    if (gameStarted) {
        return;
    }

    gameStarted = true;
    gameOver = false;

    document.getElementById("message").textContent =
        "Use Arrow Keys or WASD to move the shuttle!";
    
    showLevel1Objective();    

    gameLoop();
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
const checkButton = document.getElementById("checkBtn");

checkButton.addEventListener("click", function() {

    if (!gameStarted || gameOver) {
        return;
    }

    checkVoltage();

});
function showLevel1Objective() {
    if (currentLevel === 1) {
        document.getElementById("message").textContent =
            "Level 1: Adjust the wiper to get Motor A = 8V and Motor B = 4V!";
    }
}