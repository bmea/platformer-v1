// Game Constants
const GRAVITY = 0.6;
const PLAYER_SPEED = 5;
const JUMP_STRENGTH = 7;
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
let obstacles = [];

// Level Data - Wireframe Style Multi-Story Level with Full Stair Access
const levels = [
    {
        platforms: [
            // Top Level (y: 120)
            { x: 0, y: 120, width: 140, height: 20 },
            { x: 250, y: 120, width: 550, height: 20 },
            
            // Second Level (y: 200)
            { x: 0, y: 200, width: 190, height: 20 },
            { x: 250, y: 200, width: 550, height: 20 },
            
            // Third Level (y: 280)
            { x: 100, y: 280, width: 200, height: 20 },
            { x: 450, y: 280, width: 350, height: 20 },
            
            // Fourth Level (y: 360)
            { x: 0, y: 360, width: 330, height: 20 },
            { x: 450, y: 360, width: 350, height: 20 },
            
            // Fifth Level (y: 440)
            { x: 100, y: 440, width: 400, height: 20 },
            { x: 600, y: 440, width: 200, height: 20 },
            
            // Ground Level (y: 520)
            { x: 0, y: 520, width: 800, height: 80 }
        ],
        // Stairs between all levels (up and down)
        stairs: [
            // Left side stairs - going down
            { x: 140, y: 140, width: 50, height: 60, direction: 'down' },
            { x: 190, y: 220, width: 60, height: 60, direction: 'down' },
            { x: 100, y: 300, width: 50, height: 60, direction: 'down' },
            { x: 330, y: 380, width: 120, height: 60, direction: 'down' },
            { x: 50, y: 460, width: 50, height: 60, direction: 'down' },
            
            // Right side stairs - going down
            { x: 800, y: 140, width: 0, height: 0, direction: 'down' },
            { x: 800, y: 220, width: 0, height: 0, direction: 'down' },
            { x: 800, y: 300, width: 0, height: 0, direction: 'down' },
            { x: 800, y: 380, width: 0, height: 0, direction: 'down' },
            { x: 700, y: 460, width: 50, height: 60, direction: 'down' },
            
            // Center stairs (avoiding portal)
            { x: 400, y: 220, width: 50, height: 60, direction: 'down' },
            { x: 300, y: 300, width: 50, height: 60, direction: 'down' },
            { x: 400, y: 380, width: 50, height: 60, direction: 'down' },
            
            // Additional stairs for vertical access
            { x: 50, y: 380, width: 50, height: 60, direction: 'down' }
        ],
        enemies: [
            { x: 300, y: 160, width: 30, height: 30, speed: 2, minX: 250, maxX: 450 },
            { x: 100, y: 240, width: 30, height: 30, speed: 1.5, minX: 0, maxX: 190 },
            { x: 500, y: 320, width: 30, height: 30, speed: 2, minX: 450, maxX: 700 },
            { x: 200, y: 400, width: 30, height: 30, speed: 1.5, minX: 100, maxX: 330 }
        ],
        collectibles: [
            { x: 60, y: 80, collected: false },
            { x: 400, y: 100, collected: false },
            { x: 50, y: 160, collected: false },
            { x: 300, y: 240, collected: false },
            { x: 200, y: 320, collected: false },
            { x: 600, y: 320, collected: false },
            { x: 150, y: 400, collected: false }
        ],
        obstacles: [
            // Spikes on platforms (positioned ON solid platforms)
            // Top level platform (y: 120, x: 250-800)
            { x: 350, y: 110, type: 'spike' },
            // Second level platform (y: 200, x: 0-190 and 250-800)
            { x: 100, y: 190, type: 'spike' },
            { x: 550, y: 190, type: 'spike' },
            // Third level platform (y: 280, x: 100-300 and 450-800)
            { x: 200, y: 270, type: 'spike' },
            { x: 600, y: 270, type: 'spike' },
            // Fourth level platform (y: 360, x: 0-330 and 450-800)
            { x: 250, y: 350, type: 'spike' },
            { x: 700, y: 350, type: 'spike' },
            // Fifth level platform (y: 440, x: 100-500 and 600-800)
            { x: 300, y: 430, type: 'spike' },
            { x: 650, y: 430, type: 'spike' }
        ],
        goal: { x: 375, y: 480, width: 50, height: 40 }
    },
    {
        platforms: [
            // Top Level (y: 80)
            { x: 100, y: 80, width: 150, height: 20 },
            { x: 500, y: 80, width: 150, height: 20 },
            
            // Second Level (y: 160)
            { x: 0, y: 160, width: 200, height: 20 },
            { x: 350, y: 160, width: 250, height: 20 },
            { x: 650, y: 160, width: 150, height: 20 },
            
            // Third Level (y: 240)
            { x: 50, y: 240, width: 200, height: 20 },
            { x: 400, y: 240, width: 200, height: 20 },
            
            // Fourth Level (y: 320)
            { x: 0, y: 320, width: 800, height: 20 },
            
            // Fifth Level (y: 400)
            { x: 100, y: 400, width: 200, height: 20 },
            { x: 400, y: 400, width: 200, height: 20 },
            { x: 700, y: 400, width: 100, height: 20 },
            
            // Ground Level (y: 520)
            { x: 0, y: 520, width: 800, height: 80 }
        ],
        stairs: [
            // Left side going down
            { x: 100, y: 100, width: 50, height: 60, direction: 'down' },
            { x: 0, y: 180, width: 50, height: 60, direction: 'down' },
            { x: 50, y: 260, width: 50, height: 60, direction: 'down' },
            { x: 0, y: 340, width: 100, height: 60, direction: 'down' },
            { x: 50, y: 420, width: 50, height: 80, direction: 'down' },
            
            // Center left going down (avoiding portal)
            { x: 250, y: 100, width: 50, height: 60, direction: 'down' },
            { x: 350, y: 180, width: 50, height: 60, direction: 'down' },
            { x: 250, y: 260, width: 50, height: 60, direction: 'down' },
            { x: 300, y: 340, width: 100, height: 60, direction: 'down' },
            
            // Right side going down
            { x: 650, y: 100, width: 50, height: 60, direction: 'down' },
            { x: 750, y: 180, width: 50, height: 60, direction: 'down' },
            { x: 550, y: 260, width: 50, height: 60, direction: 'down' },
            { x: 700, y: 340, width: 100, height: 60, direction: 'down' },
            { x: 700, y: 420, width: 100, height: 80, direction: 'down' }
        ],
        enemies: [
            { x: 150, y: 120, width: 30, height: 30, speed: 2, minX: 100, maxX: 250 },
            { x: 200, y: 200, width: 30, height: 30, speed: 1.5, minX: 0, maxX: 200 },
            { x: 450, y: 200, width: 30, height: 30, speed: 1.5, minX: 350, maxX: 550 },
            { x: 350, y: 280, width: 30, height: 30, speed: 2, minX: 400, maxX: 600 }
        ],
        collectibles: [
            { x: 150, y: 40, collected: false },
            { x: 550, y: 40, collected: false },
            { x: 50, y: 120, collected: false },
            { x: 500, y: 120, collected: false },
            { x: 150, y: 200, collected: false },
            { x: 600, y: 200, collected: false },
            { x: 350, y: 360, collected: false }
        ],        obstacles: [
            // Spikes on platforms (positioned ON solid platforms)
            // Top level platforms (y: 80, x: 100-250 and 500-650)
            { x: 150, y: 70, type: 'spike' },
            { x: 550, y: 70, type: 'spike' },
            // Second level platforms (y: 160, x: 0-200, 350-600, 650-800)
            { x: 100, y: 150, type: 'spike' },
            { x: 450, y: 150, type: 'spike' },
            { x: 720, y: 150, type: 'spike' },
            // Third level platforms (y: 240, x: 50-250, 400-600)
            { x: 150, y: 230, type: 'spike' },
            { x: 500, y: 230, type: 'spike' },
            // Fourth level platform (y: 320, x: 0-800 - full platform)
            { x: 200, y: 310, type: 'spike' },
            { x: 600, y: 310, type: 'spike' },
            // Fifth level platforms (y: 400, x: 100-300, 400-600, 700-800)
            { x: 200, y: 390, type: 'spike' },
            { x: 500, y: 390, type: 'spike' },
            { x: 750, y: 390, type: 'spike' }
        ],        goal: { x: 375, y: 460, width: 50, height: 40 }
    }
];

// Initialize Level
function initLevel() {
    const levelData = levels[gameState.level - 1] || levels[0];
    platforms = [...levelData.platforms];
    obstacles = JSON.parse(JSON.stringify(levelData.obstacles));
    
    // Convert stairs into climbable platforms
    if (levelData.stairs) {
        levelData.stairs.forEach(stair => {
            const stepWidth = 15;
            const stepHeight = 15;
            const stairX = stair.x;
            const stairY = stair.y;
            
            // Create individual step platforms
            for (let i = 0; i < stair.height / stepHeight; i++) {
                const x = stairX + (i * stepWidth);
                const y = stairY + (i * stepHeight);
                platforms.push({
                    x: x,
                    y: y,
                    width: stepWidth,
                    height: stepHeight
                });
            }
        });
    }
    
    enemies = JSON.parse(JSON.stringify(levelData.enemies));
    collectibles = JSON.parse(JSON.stringify(levelData.collectibles));
    player.x = 50;
    player.y = 80;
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
    
    // Check if player is trying to drop down
    const droppingDown = keys['ArrowDown'] || keys['s'];
    
    platforms.forEach(platform => {
        if (
            player.velocityY >= 0 &&
            player.y + player.height >= platform.y &&
            player.y + player.height <= platform.y + platform.height + 5 &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width
        ) {
            // Only land on platform if not dropping down
            if (!droppingDown) {
                player.velocityY = 0;
                player.y = platform.y - player.height;
                player.jumping = false;
            }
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

    // Obstacle Logic
    obstacles.forEach(obstacle => {
        if (obstacle.type === 'spike') {
            if (
                player.x < obstacle.x + 15 &&
                player.x + player.width > obstacle.x &&
                player.y < obstacle.y + 15 &&
                player.y + player.height > obstacle.y
            ) {
                // Hit obstacle
                loseLife();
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
    // Clear Canvas - White background for pencil sketch look
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add subtle grid/texture for pencil paper effect
    ctx.strokeStyle = '#F0F0F0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    // Draw Platforms - Black outline pencil style
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(200, 200, 200, 0.3)'; // Light gray fill
    
    platforms.forEach(platform => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
    });

    // Draw Stairs
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(180, 180, 180, 0.3)';
    
    if (levels[gameState.level - 1].stairs) {
        levels[gameState.level - 1].stairs.forEach(stair => {
            const stepWidth = 15;
            const stepHeight = 15;
            const stairX = stair.x;
            const stairY = stair.y;
            
            // Draw zigzag stairs
            for (let i = 0; i < stair.height / stepHeight; i++) {
                const x = stairX + (i * stepWidth);
                const y = stairY + (i * stepHeight);
                
                ctx.strokeRect(x, y, stepWidth, stepHeight);
                ctx.fillRect(x, y, stepWidth, stepHeight);
            }
        });
    }

    // Draw Enemies - Black outline circles with X
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    enemies.forEach(enemy => {
        // Body
        ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);
        // Eyes (X pattern)
        ctx.beginPath();
        ctx.moveTo(enemy.x + 5, enemy.y + 5);
        ctx.lineTo(enemy.x + 15, enemy.y + 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(enemy.x + 15, enemy.y + 5);
        ctx.lineTo(enemy.x + 5, enemy.y + 15);
        ctx.stroke();
    });

    // Draw Collectibles - Puppies
    collectibles.forEach(collectible => {
        if (!collectible.collected) {
            ctx.strokeStyle = '#000000';
            ctx.fillStyle = '#D2691E';
            ctx.lineWidth = 1.5;
            
            // Body (larger circle)
            ctx.beginPath();
            ctx.arc(collectible.x + 10, collectible.y + 14, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Head (smaller circle on top)
            ctx.beginPath();
            ctx.arc(collectible.x + 10, collectible.y + 5, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Left ear
            ctx.beginPath();
            ctx.arc(collectible.x + 6, collectible.y + 1, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Right ear
            ctx.beginPath();
            ctx.arc(collectible.x + 14, collectible.y + 1, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Eyes
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(collectible.x + 8, collectible.y + 4, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(collectible.x + 12, collectible.y + 4, 1.5, 0, Math.PI * 2);
            ctx.fill();
            
            // Snout (small circle)
            ctx.fillStyle = '#D2691E';
            ctx.strokeStyle = '#000000';
            ctx.beginPath();
            ctx.arc(collectible.x + 10, collectible.y + 8, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    });

    // Draw Obstacles - Spikes
    ctx.strokeStyle = '#000000';
    ctx.fillStyle = '#808080';
    ctx.lineWidth = 2;
    
    obstacles.forEach(obstacle => {
        if (obstacle.type === 'spike') {
            // Draw spike (triangle)
            ctx.beginPath();
            ctx.moveTo(obstacle.x + 7.5, obstacle.y); // Top point
            ctx.lineTo(obstacle.x, obstacle.y + 15); // Bottom left
            ctx.lineTo(obstacle.x + 15, obstacle.y + 15); // Bottom right
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
    });

    // Draw Goal - Dungeon Door with Arched Top
    const goal = levels[gameState.level - 1].goal;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.fillStyle = 'rgba(100, 100, 100, 0.4)';
    
    // Draw arch (semicircle top)
    ctx.beginPath();
    ctx.arc(goal.x + goal.width / 2, goal.y, goal.width / 2, Math.PI, 0, false);
    ctx.stroke();
    
    // Draw door frame (rectangular part)
    ctx.beginPath();
    ctx.moveTo(goal.x, goal.y);
    ctx.lineTo(goal.x, goal.y + goal.height);
    ctx.lineTo(goal.x + goal.width, goal.y + goal.height);
    ctx.lineTo(goal.x + goal.width, goal.y);
    ctx.stroke();
    
    // Fill door
    ctx.fill();
    
    // Draw door details - vertical line down middle
    ctx.beginPath();
    ctx.moveTo(goal.x + goal.width / 2, goal.y);
    ctx.lineTo(goal.x + goal.width / 2, goal.y + goal.height);
    ctx.stroke();
    
    // Draw door handles (circles)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(goal.x + goal.width / 4, goal.y + goal.height / 2, 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(goal.x + (goal.width * 3) / 4, goal.y + goal.height / 2, 3, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw question mark inside door
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', goal.x + goal.width / 2, goal.y + goal.height / 2 + 5);

    // Draw Player as Red Stickman
    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;
    
    ctx.strokeStyle = '#FF0000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Head (circle)
    ctx.fillStyle = '#FF0000';
    ctx.beginPath();
    ctx.arc(playerCenterX, player.y + 8, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Body (vertical line)
    ctx.beginPath();
    ctx.moveTo(playerCenterX, player.y + 14);
    ctx.lineTo(playerCenterX, player.y + 28);
    ctx.stroke();
    
    // Arms (horizontal lines)
    ctx.beginPath();
    ctx.moveTo(playerCenterX - 10, player.y + 18);
    ctx.lineTo(playerCenterX + 10, player.y + 18);
    ctx.stroke();
    
    // Left Leg
    ctx.beginPath();
    ctx.moveTo(playerCenterX, player.y + 28);
    ctx.lineTo(playerCenterX - 6, player.y + 38);
    ctx.stroke();
    
    // Right Leg
    ctx.beginPath();
    ctx.moveTo(playerCenterX, player.y + 28);
    ctx.lineTo(playerCenterX + 6, player.y + 38);
    ctx.stroke();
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
