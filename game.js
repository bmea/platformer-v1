// Game Constants
const GRAVITY = 0.6;
const PLAYER_SPEED = 5;
const JUMP_STRENGTH = 12;
const TILE_SIZE = 40;

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game State
let gameState = {
    level: 1,
    score: 0,
    lives: 3,
    paused: false,
    gameOver: false
};

// Player Object
const player = {
    x: 100,
    y: 400,
    width: 30,
    height: 40,
    velocityY: 0,
    velocityX: 0,
    jumping: false,
    direction: 1 // 1 for right, -1 for left
};

// Input Handling
const keys = {};
window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (e.key === ' ') e.preventDefault(); // Prevent space scroll
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Game Objects
let platforms = [];
let enemies = [];
let collectibles = [];

// Level Data
const levels = [
    {
        platforms: [
            { x: 0, y: 560, width: 800, height: 40 }, // Ground
            { x: 150, y: 480, width: 200, height: 20 },
            { x: 450, y: 400, width: 200, height: 20 },
            { x: 700, y: 350, width: 100, height: 20 }
        ],
        enemies: [
            { x: 200, y: 420, width: 30, height: 30, speed: 2, minX: 150, maxX: 350 }
        ],
        collectibles: [
            { x: 250, y: 440, collected: false },
            { x: 550, y: 360, collected: false },
            { x: 750, y: 310, collected: false }
        ],
        goal: { x: 700, y: 290, width: 40, height: 40 }
    },
    {
        platforms: [
            { x: 0, y: 560, width: 800, height: 40 },
            { x: 100, y: 480, width: 150, height: 20 },
            { x: 300, y: 420, width: 150, height: 20 },
            { x: 500, y: 360, width: 150, height: 20 },
            { x: 650, y: 300, width: 150, height: 20 }
        ],
        enemies: [
            { x: 150, y: 420, width: 30, height: 30, speed: 2.5, minX: 100, maxX: 250 },
            { x: 400, y: 360, width: 30, height: 30, speed: 2, minX: 300, maxX: 450 }
        ],
        collectibles: [
            { x: 150, y: 440, collected: false },
            { x: 350, y: 380, collected: false },
            { x: 550, y: 320, collected: false },
            { x: 700, y: 260, collected: false }
        ],
        goal: { x: 680, y: 260, width: 40, height: 40 }
    }
];

// Initialize Level
function initLevel() {
    const levelData = levels[gameState.level - 1] || levels[0];
    platforms = [...levelData.platforms];
    enemies = JSON.parse(JSON.stringify(levelData.enemies));
    collectibles = JSON.parse(JSON.stringify(levelData.collectibles));
    player.x = 50;
    player.y = 480;
    player.velocityY = 0;
    player.velocityX = 0;
}

// Update Game Logic
function update() {
    if (gameState.paused || gameState.gameOver) return;

    // Player Movement
    player.velocityX = 0;
    if (keys['ArrowLeft'] || keys['a']) {
        player.velocityX = -PLAYER_SPEED;
        player.direction = -1;
    }
    if (keys['ArrowRight'] || keys['d']) {
        player.velocityX = PLAYER_SPEED;
        player.direction = 1;
    }

    // Apply Gravity
    player.velocityY += GRAVITY;
    player.y += player.velocityY;
    player.x += player.velocityX;

    // Boundary Check (left and right)
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

    // Platform Collision
    player.jumping = true;
    platforms.forEach(platform => {
        if (
            player.velocityY >= 0 &&
            player.y + player.height >= platform.y &&
            player.y + player.height <= platform.y + platform.height + 5 &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width
        ) {
            player.velocityY = 0;
            player.y = platform.y - player.height;
            player.jumping = false;
        }
    });

    // Jump Input
    if ((keys[' '] || keys['ArrowUp'] || keys['w']) && !player.jumping) {
        player.velocityY = -JUMP_STRENGTH;
        player.jumping = true;
    }

    // Fall off screen
    if (player.y > canvas.height) {
        loseLife();
    }

    // Enemy Logic
    enemies.forEach(enemy => {
        enemy.x += enemy.speed;
        if (enemy.x <= enemy.minX || enemy.x >= enemy.maxX) {
            enemy.speed *= -1;
        }

        // Enemy Collision
        if (
            player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y
        ) {
            if (player.velocityY > 0 && player.y + player.height - enemy.y < 15) {
                // Jump on enemy
                enemy.x = -100; // Remove enemy
                gameState.score += 100;
            } else {
                // Hit by enemy
                loseLife();
            }
        }
    });

    // Collectible Logic
    collectibles.forEach(collectible => {
        if (!collectible.collected) {
            if (
                player.x < collectible.x + 20 &&
                player.x + player.width > collectible.x &&
                player.y < collectible.y + 20 &&
                player.y + player.height > collectible.y
            ) {
                collectible.collected = true;
                gameState.score += 10;
            }
        }
    });

    // Goal Collision
    const goal = levels[gameState.level - 1].goal;
    if (
        player.x < goal.x + goal.width &&
        player.x + player.width > goal.x &&
        player.y < goal.y + goal.height &&
        player.y + player.height > goal.y
    ) {
        nextLevel();
    }

    updateUI();
}

// Draw Game
function draw() {
    // Clear Canvas
    ctx.fillStyle = '#e0f6ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Platforms
    ctx.fillStyle = '#228B22';
    platforms.forEach(platform => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        ctx.strokeStyle = '#1a5c1a';
        ctx.lineWidth = 2;
        ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
    });

    // Draw Enemies
    ctx.fillStyle = '#ff4444';
    enemies.forEach(enemy => {
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        // Draw eyes
        ctx.fillStyle = '#000';
        ctx.fillRect(enemy.x + 5, enemy.y + 5, 5, 5);
        ctx.fillRect(enemy.x + 20, enemy.y + 5, 5, 5);
        ctx.fillStyle = '#ff4444';
    });

    // Draw Collectibles
    collectibles.forEach(collectible => {
        if (!collectible.collected) {
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(collectible.x + 10, collectible.y + 10, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFA500';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });

    // Draw Goal
    const goal = levels[gameState.level - 1].goal;
    ctx.fillStyle = '#FF1493';
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('★', goal.x + goal.width / 2, goal.y + goal.height / 2 + 7);

    // Draw Player
    ctx.fillStyle = '#4169E1';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    // Draw eyes
    ctx.fillStyle = '#FFF';
    const eyeOffset = player.direction > 0 ? 8 : 10;
    ctx.fillRect(player.x + eyeOffset, player.y + 8, 6, 8);
    // Draw direction
    ctx.fillStyle = '#000';
    ctx.fillRect(player.x + eyeOffset + 2, player.y + 10, 2, 4);
}

// UI Updates
function updateUI() {
    document.getElementById('level').textContent = gameState.level;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('lives').textContent = gameState.lives;
}

// Game Functions
function loseLife() {
    gameState.lives--;
    if (gameState.lives <= 0) {
        gameState.gameOver = true;
        alert('Game Over! Final Score: ' + gameState.score);
        location.reload();
    } else {
        initLevel();
    }
}

function nextLevel() {
    gameState.level++;
    if (gameState.level > levels.length) {
        alert('You Won! Final Score: ' + gameState.score);
        gameState.level = 1;
        gameState.score = 0;
        gameState.lives = 3;
    }
    initLevel();
}

// Button Events
document.getElementById('pauseBtn').addEventListener('click', () => {
    gameState.paused = !gameState.paused;
    document.getElementById('pauseBtn').textContent = gameState.paused ? 'Resume' : 'Pause';
});

document.getElementById('resetBtn').addEventListener('click', () => {
    initLevel();
    gameState.paused = false;
    document.getElementById('pauseBtn').textContent = 'Pause';
});

// Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start Game
initLevel();
updateUI();
gameLoop();
