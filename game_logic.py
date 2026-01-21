"""
EduBlocks Platformer Game - Python Game Logic
This file contains the core game logic that can be used with EduBlocks
for educational purposes and visual programming.
"""

class Player:
    """Represents the red stickman player character in the game."""
    
    def __init__(self, x, y, width=30, height=40):
        self.x = x
        self.y = y
        self.width = width
        self.height = height
        self.velocity_x = 0
        self.velocity_y = 0
        self.jumping = False
        self.direction = 1  # 1 for right, -1 for left
        self.speed = 5
        self.jump_strength = 7  # Jumps approximately 1 player height
        self.dropping = False  # Whether player is dropping through platforms
    
    def move_left(self):
        """Move player left."""
        self.velocity_x = -self.speed
        self.direction = -1
    
    def move_right(self):
        """Move player right."""
        self.velocity_x = self.speed
        self.direction = 1
    
    def stop_horizontal(self):
        """Stop horizontal movement."""
        self.velocity_x = 0
    
    def jump(self):
        """Make player jump if not already jumping."""
        if not self.jumping:
            self.velocity_y = -self.jump_strength
            self.jumping = True
    
    def start_drop(self):
        """Begin dropping down through platforms."""
        self.dropping = True
    
    def stop_drop(self):
        """Stop dropping through platforms."""
        self.dropping = False
    
    def update(self, gravity=0.6):
        """Update player position and physics."""
        # Apply gravity
        self.velocity_y += gravity
        self.y += self.velocity_y
        self.x += self.velocity_x
    
    def is_on_ground(self):
        """Check if player is on the ground."""
        return self.jumping == False
    
    def get_position(self):
        """Return player's current position."""
        return (self.x, self.y)


class Platform:
    """Represents a platform in the game."""
    
    def __init__(self, x, y, width, height):
        self.x = x
        self.y = y
        self.width = width
        self.height = height
    
    def check_collision(self, player):
        """Check if player collides with platform."""
        if (player.velocity_y >= 0 and
            player.y + player.height >= self.y and
            player.y + player.height <= self.y + self.height + 5 and
            player.x + player.width > self.x and
            player.x < self.x + self.width):
            return True
        return False
    
    def land_player(self, player):
        """Land player on platform."""
        player.velocity_y = 0
        player.y = self.y - player.height
        player.jumping = False


class Enemy:
    """Represents an enemy in the game."""
    
    def __init__(self, x, y, width=30, height=30, speed=2):
        self.x = x
        self.y = y
        self.width = width
        self.height = height
        self.speed = speed
        self.min_x = x - 100
        self.max_x = x + 100
        self.active = True
    
    def update(self):
        """Update enemy position."""
        if self.active:
            self.x += self.speed
            if self.x <= self.min_x or self.x >= self.max_x:
                self.speed *= -1
    
    def check_collision(self, player):
        """Check if enemy collides with player."""
        if (player.x < self.x + self.width and
            player.x + player.width > self.x and
            player.y < self.y + self.height and
            player.y + player.height > self.y):
            return True
        return False
    
    def deactivate(self):
        """Remove enemy from game."""
        self.active = False


class Collectible:
    """Represents a collectible puppy in the game."""
    
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.collected = False
        self.point_value = 10  # Puppies worth 10 points
    
    def check_collision(self, player):
        """Check if player collects this puppy."""
        if not self.collected:
            if (player.x < self.x + 20 and
                player.x + player.width > self.x and
                player.y < self.y + 20 and
                player.y + player.height > self.y):
                self.collected = True
                return True
        return False
    
    def get_points(self):
        """Return points for collecting this puppy."""
        return self.point_value


class Obstacle:
    """Represents an obstacle (spike) in the game."""
    
    def __init__(self, x, y, obstacle_type='spike'):
        self.x = x
        self.y = y
        self.type = obstacle_type
        self.width = 15
        self.height = 15
    
    def check_collision(self, player):
        """Check if player collides with this obstacle."""
        if (player.x < self.x + self.width and
            player.x + player.width > self.x and
            player.y < self.y + self.height and
            player.y + player.height > self.y):
            return True
        return False


class Stair:
    """Represents a staircase for climbing between levels."""
    
    def __init__(self, x, y, width, height, direction='down'):
        self.x = x
        self.y = y
        self.width = width
        self.height = height
        self.direction = direction  # 'up' or 'down'
        self.step_width = 15
        self.step_height = 15
    
    def get_steps(self):
        """Return list of individual step platforms."""
        steps = []
        num_steps = int(self.height / self.step_height)
        for i in range(num_steps):
            step_x = self.x + (i * self.step_width)
            step_y = self.y + (i * self.step_height)
            steps.append({
                'x': step_x,
                'y': step_y,
                'width': self.step_width,
                'height': self.step_height
            })
        return steps


class GameLevel:
    """Represents a game level."""
    
    def __init__(self, level_number):
        self.level_number = level_number
        self.platforms = []
        self.enemies = []
        self.collectibles = []
        self.obstacles = []
        self.stairs = []
        self.goal = None
        self.player = None
        self.score = 0
        self.completed = False
    
    def add_platform(self, x, y, width, height):
        """Add a platform to the level."""
        self.platforms.append(Platform(x, y, width, height))
    
    def add_enemy(self, x, y, width=30, height=30, speed=2):
        """Add an enemy to the level."""
        enemy = Enemy(x, y, width, height, speed)
        self.enemies.append(enemy)
        return enemy
    
    def add_collectible(self, x, y):
        """Add a collectible puppy to the level."""
        collectible = Collectible(x, y)
        self.collectibles.append(collectible)
        return collectible
    
    def add_obstacle(self, x, y, obstacle_type='spike'):
        """Add an obstacle to the level."""
        obstacle = Obstacle(x, y, obstacle_type)
        self.obstacles.append(obstacle)
        return obstacle
    
    def add_stair(self, x, y, width, height, direction='down'):
        """Add a staircase to the level."""
        stair = Stair(x, y, width, height, direction)
        self.stairs.append(stair)
        return stair
    
    def set_goal(self, x, y):
        """Set the goal position (dungeon door) for this level."""
        self.goal = (x, y)
    
    def update(self):
        """Update all game objects in the level."""
        if self.player:
            self.player.update()
            
            # Check platform collisions (unless dropping)
            if not self.player.dropping:
                for platform in self.platforms:
                    if platform.check_collision(self.player):
                        platform.land_player(self.player)
            
            # Update enemies
            for enemy in self.enemies:
                enemy.update()
                if enemy.check_collision(self.player):
                    if self.player.velocity_y > 0 and self.player.y + self.player.height - enemy.y < 15:
                        # Jumped on enemy
                        enemy.deactivate()
                        self.score += 100
                    else:
                        # Hit by enemy
                        return False
            
            # Check obstacle collisions
            for obstacle in self.obstacles:
                if obstacle.check_collision(self.player):
                    # Hit obstacle
                    return False
            
            # Check collectibles (puppies)
            for collectible in self.collectibles:
                if collectible.check_collision(self.player):
                    self.score += collectible.get_points()
            
            # Check goal (dungeon door)
            if self.goal:
                if (self.player.x < self.goal[0] + 50 and
                    self.player.x + self.player.width > self.goal[0] and
                    self.player.y < self.goal[1] + 40 and
                    self.player.y + self.player.height > self.goal[1]):
                    self.completed = True
        
        return True
    
    def is_level_complete(self):
        """Check if level is completed."""
        return self.completed


class Game:
    """Main game class for managing the platformer game."""
    
    def __init__(self):
        self.current_level = 1
        self.total_score = 0
        self.lives = 3
        self.levels = {}
        self.current_game_level = None
    
    def create_level(self, level_number):
        """Create and return a new game level."""
        level = GameLevel(level_number)
        self.levels[level_number] = level
        return level
    
    def load_level(self, level_number):
        """Load a specific level."""
        if level_number in self.levels:
            self.current_game_level = self.levels[level_number]
            self.current_level = level_number
            return True
        return False
    
    def next_level(self):
        """Move to the next level."""
        self.current_level += 1
        if self.load_level(self.current_level):
            return True
        else:
            return False  # No more levels
    
    def lose_life(self):
        """Lose a life."""
        self.lives -= 1
        return self.lives > 0
    
    def add_score(self, points):
        """Add points to the total score."""
        self.total_score += points
    
    def get_game_info(self):
        """Get current game information."""
        return {
            'level': self.current_level,
            'score': self.total_score,
            'lives': self.lives,
            'completed': self.current_game_level.is_level_complete() if self.current_game_level else False
        }


# Example usage for creating a level with EduBlocks
def create_example_level():
    """Create an example multi-story level for demonstration."""
    game = Game()
    
    # Create Level 1 - Multi-story platformer with stairs
    level1 = game.create_level(1)
    
    # Add platforms (5 levels)
    level1.add_platform(0, 120, 140, 20)      # Top level left
    level1.add_platform(250, 120, 550, 20)    # Top level right
    level1.add_platform(0, 200, 190, 20)      # Second level left
    level1.add_platform(250, 200, 550, 20)    # Second level right
    level1.add_platform(100, 280, 200, 20)    # Third level left
    level1.add_platform(450, 280, 350, 20)    # Third level right
    level1.add_platform(0, 360, 330, 20)      # Fourth level left
    level1.add_platform(450, 360, 350, 20)    # Fourth level right
    level1.add_platform(100, 440, 400, 20)    # Fifth level left
    level1.add_platform(600, 440, 200, 20)    # Fifth level right
    level1.add_platform(0, 520, 800, 80)      # Ground level
    
    # Add stairs for navigation
    level1.add_stair(140, 140, 50, 60, 'down')
    level1.add_stair(190, 220, 60, 60, 'down')
    level1.add_stair(100, 300, 50, 60, 'down')
    level1.add_stair(330, 380, 120, 60, 'down')
    level1.add_stair(50, 460, 50, 60, 'down')
    level1.add_stair(700, 460, 50, 60, 'down')
    
    # Add enemies
    level1.add_enemy(300, 160, speed=2)
    level1.add_enemy(150, 240, speed=1.5)
    level1.add_enemy(550, 320, speed=2)
    level1.add_enemy(200, 400, speed=1.5)
    
    # Add collectible puppies
    level1.add_collectible(60, 80)
    level1.add_collectible(400, 100)
    level1.add_collectible(50, 160)
    level1.add_collectible(300, 240)
    level1.add_collectible(200, 320)
    level1.add_collectible(600, 320)
    level1.add_collectible(150, 400)
    
    # Add spike obstacles
    level1.add_obstacle(350, 110, 'spike')
    level1.add_obstacle(100, 190, 'spike')
    level1.add_obstacle(550, 190, 'spike')
    level1.add_obstacle(200, 270, 'spike')
    level1.add_obstacle(600, 270, 'spike')
    level1.add_obstacle(250, 350, 'spike')
    level1.add_obstacle(700, 350, 'spike')
    level1.add_obstacle(300, 430, 'spike')
    level1.add_obstacle(650, 430, 'spike')
    
    # Set dungeon door goal
    level1.set_goal(375, 480)
    
    # Create player and start level
    level1.player = Player(50, 80)
    
    return game


if __name__ == "__main__":
    # Test the game logic
    game = create_example_level()
    print("Game created successfully!")
    print(f"Current level: {game.current_level}")
    print(f"Score: {game.total_score}")
    print(f"Lives: {game.lives}")
