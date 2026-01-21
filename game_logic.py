"""
EduBlocks Platformer Game - Python Game Logic
This file contains the core game logic that can be used with EduBlocks
for educational purposes and visual programming.
"""

class Player:
    """Represents the player character in the game."""
    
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
        self.jump_strength = 12
    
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
    """Represents a collectible item in the game."""
    
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.collected = False
        self.point_value = 10
    
    def check_collision(self, player):
        """Check if player collects this item."""
        if not self.collected:
            if (player.x < self.x + 20 and
                player.x + player.width > self.x and
                player.y < self.y + 20 and
                player.y + player.height > self.y):
                self.collected = True
                return True
        return False
    
    def get_points(self):
        """Return points for this collectible."""
        return self.point_value


class GameLevel:
    """Represents a game level."""
    
    def __init__(self, level_number):
        self.level_number = level_number
        self.platforms = []
        self.enemies = []
        self.collectibles = []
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
        """Add a collectible to the level."""
        collectible = Collectible(x, y)
        self.collectibles.append(collectible)
        return collectible
    
    def set_goal(self, x, y):
        """Set the goal position for this level."""
        self.goal = (x, y)
    
    def update(self):
        """Update all game objects in the level."""
        if self.player:
            self.player.update()
            
            # Check platform collisions
            for platform in self.platforms:
                if platform.check_collision(self.player):
                    platform.land_player(self.player)
            
            # Update enemies
            for enemy in self.enemies:
                enemy.update()
                if enemy.check_collision(self.player):
                    if self.player.velocity_y > 0:
                        enemy.deactivate()
                        self.score += 100
                    else:
                        return False  # Player hit
            
            # Check collectibles
            for collectible in self.collectibles:
                if collectible.check_collision(self.player):
                    self.score += collectible.get_points()
            
            # Check goal
            if self.goal:
                if (self.player.x < self.goal[0] + 40 and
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
    """Create an example level for demonstration."""
    game = Game()
    
    # Create Level 1
    level1 = game.create_level(1)
    
    # Add platforms
    level1.add_platform(0, 560, 800, 40)      # Ground
    level1.add_platform(150, 480, 200, 20)    # Platform 1
    level1.add_platform(450, 400, 200, 20)    # Platform 2
    level1.add_platform(700, 350, 100, 20)    # Platform 3
    
    # Add enemies
    level1.add_enemy(200, 420, speed=2)
    
    # Add collectibles
    level1.add_collectible(250, 440)
    level1.add_collectible(550, 360)
    level1.add_collectible(750, 310)
    
    # Set goal
    level1.set_goal(700, 290)
    
    # Create player
    level1.player = Player(50, 480)
    
    return game


if __name__ == "__main__":
    # Test the game logic
    game = create_example_level()
    print("Game created successfully!")
    print(f"Current level: {game.current_level}")
    print(f"Score: {game.total_score}")
    print(f"Lives: {game.lives}")
