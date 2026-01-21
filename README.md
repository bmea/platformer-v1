# EduBlocks Platformer Game Project

A browser-based multi-story platformer game with pencil sketch aesthetics, created for educational purposes with support for EduBlocks visual programming.

## Features

- **Browser-Based Gameplay**: Play directly in your web browser with HTML5 Canvas
- **Two Levels**: Multi-story platformer levels with 5+ platforms per level
- **Pencil Sketch Art Style**: Black and white line-art wireframe design
- **Stickman Player**: Red stick figure protagonist
- **Complex Navigation**: Multiple stairs for climbing up and down between levels
- **Enemies**: Patrolling red square enemies that can be defeated
- **Collectibles**: Cute puppies to collect for points
- **Spike Obstacles**: Hazards placed on platforms to avoid
- **Dungeon Door Goal**: Arched portal door to complete each level
- **Score System**: Earn points by collecting puppies (+10) and defeating enemies (+100)
- **Lives System**: 3 lives to complete the game
- **Physics System**: Gravity, platform collision, drop-down mechanic
- **Python Game Logic**: Python classes for educational purposes and EduBlocks integration

## Project Structure

```
platformer-v1/
├── index.html          # Main HTML file (game interface)
├── style.css           # Game styling with pencil sketch theme
├── game.js             # Browser-based game logic and rendering
├── game_logic.py       # Python game logic for EduBlocks
└── README.md           # This file
```

## How to Play

1. Open `index.html` in your web browser
2. Use **Arrow Keys** or **A/D** to move left and right
3. Press **Space**, **Up Arrow**, or **W** to jump
4. Press **Down Arrow** or **S** to drop down through platforms
5. Collect puppies (brown circles) for points
6. Avoid spikes (gray triangles) and enemies (red squares)
7. Reach the dungeon door (arched portal) to complete the level
8. Progress through all levels to win!

## Game Mechanics

### Player (Red Stickman)
- Starts at the top platform
- Can move left and right with smooth controls
- Jumps approximately 1 player height
- Can walk on platforms and stairs
- Can drop down through platforms using down key
- Falls off the bottom = lose a life

### Platforms
- Black outlined rectangles with light gray fill
- Multiple platforms on each level at different heights
- Must navigate between them to reach the goal
- Player can stand and walk on platforms

### Stairs
- Black zigzag lines connecting platforms vertically
- Climbable by walking into them
- Multiple stairs on each level for different routes
- Allow both ascending and descending movement

### Enemies
- Red squares that patrol back and forth
- Jump on enemies to defeat and earn 100 points
- Enemy disappears after being jumped on
- Colliding from the side or top = lose a life

### Collectibles (Puppies)
- Brown circles with ears, eyes, and snout
- Worth 10 points each
- Found scattered across platforms
- Collect to increase score

### Obstacles (Spikes)
- Gray triangles on solid platforms
- Touching spikes = lose a life
- Must navigate around them carefully

### Goal (Dungeon Door)
- Arched black door with question mark inside
- Two door handles on each side
- Reach it to complete the level
- Located at ground level

## Controls

| Action | Keys |
|--------|------|
| Move Left | `A` or `←` |
| Move Right | `D` or `→` |
| Jump | `Space`, `W`, or `↑` |
| Drop Down | `↓` or `S` |
| Pause/Resume | Click "Pause" button |
| Reset Level | Click "Reset Level" button |

## Level Design

### Level 1 - Multi-Story Platformer
- **11 platforms** across 5+ different height levels
- **6 stair sets** connecting all levels (left and right sides)
- **4 patrolling enemies** with varied speeds
- **7 collectible puppies** scattered across platforms
- **9 spike obstacles** placed on solid platform sections
- **Dungeon door goal** at ground level (x: 375, y: 480)
- **Difficulty**: Navigate multiple levels, avoid spikes, defeat enemies

Platform Layout:
- Top level: 2 platforms (y: 120)
- Level 2: 2 platforms (y: 200)
- Level 3: 2 platforms (y: 280)
- Level 4: 2 platforms (y: 360)
- Level 5: 2 platforms (y: 440)
- Ground: 1 full-width platform (y: 520)

### Level 2 - Complex Multi-Level Layout
- **11 platforms** with staggered configurations
- **4 stair sets** for various navigation routes
- **4 patrolling enemies** with different patrol distances
- **7 collectible puppies** placed strategically
- **10 spike obstacles** on platforms
- **Dungeon door goal** at ground level (x: 375, y: 460)
- **Difficulty**: More complex platform arrangement, additional obstacles

Platform Layout:
- Top level: 2 platforms (y: 80)
- Level 2: 3 platforms (y: 160)
- Level 3: 2 platforms (y: 240)
- Level 4: 1 full-width platform (y: 320)
- Level 5: 3 platforms (y: 400)
- Ground: 1 full-width platform (y: 520)

## Scoring

- **Puppy collection**: +10 points each
- **Enemy defeat**: +100 points each (jump on them)
- **Level completion**: Reach dungeon door to advance
- **Perfect playthrough**: Complete both levels without losing lives

## Python Game Logic (game_logic.py)

The `game_logic.py` file contains Python classes for the game that can be used with EduBlocks:

- **Player**: Handles player movement, jumping, and drop-through mechanics
- **Platform**: Represents platforms with collision detection
- **Enemy**: Manages enemy behavior, patrol patterns, and AI
- **Collectible**: Handles collectible puppies and scoring (+10 points)
- **Obstacle**: Represents spike hazards with collision detection
- **Stair**: Represents staircases for multi-level navigation
- **GameLevel**: Manages a single game level with all game objects
- **Game**: Main game manager class for level progression and state

### Example Usage

```python
from game_logic import Game, Player, Obstacle, Stair

# Create game and level
game = Game()
level = game.create_level(1)

# Add platforms for multi-level layout
level.add_platform(0, 120, 140, 20)      # Top level platform
level.add_platform(250, 120, 550, 20)    # Right side platform
level.add_platform(0, 200, 190, 20)      # Second level left
level.add_platform(250, 200, 550, 20)    # Second level right

# Add stairs for navigation
level.add_stair(140, 140, 50, 60, 'down')  # Stairs connecting levels
level.add_stair(190, 220, 60, 60, 'down')  # More stairs

# Add enemies
level.add_enemy(300, 160, speed=2)
level.add_enemy(150, 240, speed=1.5)

# Add collectible puppies
level.add_collectible(60, 80)
level.add_collectible(400, 100)

# Add spike obstacles
level.add_obstacle(350, 110, 'spike')
level.add_obstacle(100, 190, 'spike')

# Set dungeon door goal
level.set_goal(375, 480)

# Create player at top platform
level.player = Player(50, 80)

# Update game state each frame
level.update()
```

### Player Methods

- `move_left()` - Move player left
- `move_right()` - Move player right
- `stop_horizontal()` - Stop horizontal movement
- `jump()` - Make player jump (if not already jumping)
- `start_drop()` - Begin dropping through platforms
- `stop_drop()` - Stop dropping
- `update(gravity=0.6)` - Update player physics and position
- `is_on_ground()` - Check if player is on ground
- `get_position()` - Return current x, y position

### GameLevel Methods

- `add_platform(x, y, width, height)` - Add a platform
- `add_enemy(x, y, width, height, speed)` - Add an enemy
- `add_collectible(x, y)` - Add a puppy collectible
- `add_obstacle(x, y, type)` - Add a spike obstacle
- `add_stair(x, y, width, height, direction)` - Add stairs
- `set_goal(x, y)` - Set dungeon door position
- `update()` - Update all game objects and check collisions
- `is_level_complete()` - Check if level is finished

### Game Class Methods

- `create_level(level_number)` - Create a new level
- `load_level(level_number)` - Load a specific level
- `next_level()` - Progress to next level
- `lose_life()` - Lose a life
- `add_score(points)` - Add points to score
- `get_game_info()` - Get current game state

## Visual Style

The game features a **pencil sketch wireframe aesthetic**:
- White background simulating paper
- Black outlines for all game elements
- Light gray fills for platforms and stairs
- No colored fills except for:
  - **Red stickman player** with visible body parts
  - **Brown puppies** with ears, eyes, and snout
  - **Gray spikes** (triangular obstacles)

### Rendering Details (Canvas)
- 800x600 resolution
- Black 2-3px stroke outlines
- Light gray 0.3-0.4 opacity fills
- Clear vector-based graphics
- Text rendering for goal marker (?)
- Eyes and details on enemies and player

## JavaScript Implementation (game.js)

The browser-based game uses HTML5 Canvas for rendering and includes:

- **Canvas rendering**: All graphics drawn with 2D context
- **Game loop**: RequestAnimationFrame for smooth 60fps gameplay
- **Input handling**: Keyboard event listeners for all controls
- **Collision detection**: AABB (Axis-Aligned Bounding Box) collision system
- **Physics engine**: Gravity, velocity, and acceleration
- **State management**: Game state tracking (level, score, lives, paused)
- **UI elements**: Score display, level counter, lives counter, control buttons
- **Dynamic rendering**: Stairs rendered from stair definitions

### Game Constants
- `GRAVITY = 0.6` - Gravity acceleration
- `PLAYER_SPEED = 5` - Horizontal movement speed
- `JUMP_STRENGTH = 7` - Jump force (approximately 1 player height)
- `TILE_SIZE = 40` - Base tile size for scaling

### Key Functions
- `update()` - Updates all game logic and physics each frame
- `draw()` - Renders all game elements to canvas
- `gameLoop()` - Main game loop using requestAnimationFrame
- `initLevel()` - Initializes level with platforms, enemies, obstacles, stairs
- `loseLife()` - Handles player death and life loss
- `nextLevel()` - Progresses to next level or wins game

## Educational Use

This project is designed for educational purposes and teaches:
- **Game development fundamentals**: Game loops, rendering, physics
- **Object-oriented programming**: Python classes with methods and properties
- **Game physics**: Gravity, velocity, collision detection, platform mechanics
- **Event handling**: Keyboard input, game state management
- **Canvas graphics**: 2D drawing, vector rendering, animations
- **Level design**: Platform placement, difficulty progression, player flow
- **Collision systems**: AABB collision detection for platformers
- **JavaScript/Python interop**: Learning both languages in game context

## Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Graphics**: HTML5 Canvas 2D Context
- **Backend Logic**: Python 3 classes
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **No dependencies**: Vanilla JavaScript, no frameworks required

## Future Enhancements

- **More levels**: 3+ additional levels with increasing complexity
- **Power-ups**: Shield, double jump, slow-motion mechanics
- **Audio**: Sound effects and background music
- **High scores**: Persistent score tracking and leaderboard
- **Mobile support**: Touch controls for mobile devices
- **Additional obstacles**: Moving platforms, conveyor belts, lava
- **Boss enemies**: Special enemy types with unique behavior
- **Checkpoints**: Mid-level save points
- **Multiplayer**: Local co-op or competitive modes
- **Difficulty settings**: Easy, Normal, Hard modes
- **Accessibility**: Colorblind modes, controller support

## License

This project is provided as-is for educational purposes.

## Author

Created for EduBlocks educational platformer game project.
