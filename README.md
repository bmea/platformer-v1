# EduBlocks Platformer Game Project

A browser-based platformer game created for educational purposes with support for EduBlocks visual programming.

## Features

- **Browser-Based Gameplay**: Play directly in your web browser with HTML5 Canvas
- **Two Levels**: Progressive difficulty with multiple platforms, enemies, and collectibles
- **Player Controls**: Smooth movement and jumping mechanics
- **Enemies**: Moving enemies that can be jumped on or avoided
- **Collectibles**: Gold coins to collect for extra points
- **Score System**: Track your progress with a scoring system
- **Lives System**: 3 lives to complete the levels
- **Python Game Logic**: Python classes for educational purposes and EduBlocks integration

## Project Structure

```
platformer-v1/
├── index.html          # Main HTML file (game interface)
├── style.css           # Game styling
├── game.js             # Browser-based game logic
├── game_logic.py       # Python game logic for EduBlocks
└── README.md           # This file
```

## How to Play

1. Open `index.html` in your web browser
2. Use **Arrow Keys** or **A/D** to move left and right
3. Press **Space**, **Up Arrow**, or **W** to jump
4. Collect all gold coins while avoiding enemies
5. Reach the pink star (★) to complete the level
6. Progress through all levels to win!

## Game Mechanics

### Player
- Blue square that can move and jump
- Can jump on enemies to defeat them
- Falls off the bottom = lose a life

### Platforms
- Green rectangles you can stand on
- Navigate across them to reach the goal

### Enemies
- Red squares that patrol back and forth
- Jump on them to defeat and get 100 points
- Colliding from the side/top = lose a life

### Collectibles
- Gold circles worth 10 points each
- All must be collected to progress

### Goal
- Pink square with a star (★)
- Reach it to complete the level

## Controls

| Action | Keys |
|--------|------|
| Move Left | `A` or `←` |
| Move Right | `D` or `→` |
| Jump | `Space`, `W`, or `↑` |
| Pause/Resume | Click "Pause" button |
| Reset Level | Click "Reset Level" button |

## Python Game Logic (game_logic.py)

The `game_logic.py` file contains Python classes for the game that can be used with EduBlocks:

- **Player**: Handles player movement and jumping
- **Platform**: Represents platforms and collision detection
- **Enemy**: Manages enemy behavior and AI
- **Collectible**: Handles collectible items and scoring
- **GameLevel**: Manages a single game level
- **Game**: Main game manager class

### Example Usage

```python
from game_logic import Game, Player

game = Game()
level = game.create_level(1)
player = Player(50, 480)

# Add platforms
level.add_platform(0, 560, 800, 40)
level.add_platform(150, 480, 200, 20)

# Add enemies
level.add_enemy(200, 420, speed=2)

# Add collectibles
level.add_collectible(250, 440)

# Update game state
level.player = player
level.update()
```

## Scoring

- Coin collection: +10 points
- Enemy defeat: +100 points
- Bonus: Complete all levels

## Future Enhancements

- More levels with increased difficulty
- Power-ups (shield, speed boost, etc.)
- Sound effects and music
- High score tracking
- Mobile touch controls
- More enemy types
- Moving platforms
- Spike obstacles

## Educational Use

This project is designed for educational purposes and can be used with EduBlocks to teach:
- Game development concepts
- Object-oriented programming (Python classes)
- Game physics (gravity, collision detection)
- Event handling and input management
- Game loops and state management

## License

This project is provided as-is for educational purposes.

## Author

Created for EduBlocks educational platformer game project.
