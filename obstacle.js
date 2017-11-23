const OBSTACLE_SPRITESHEET_Y = 867;
const OBSTACLE_SPRITESHEET_WIDTH = 50;
const OBSTACLE_SPRITESHEET_HEIGHT = 120;

const COLORS = [
	662, // Red
	719, // Pink
	779, // Blue
	839, // Green
	898, // Yellow
];

class Obstacle
{
    constructor(x, y)
    {
		this.x = x;
		this.y = y - Math.floor(20 + Math.random() * 100);
		this.width = OBSTACLE_SPRITESHEET_WIDTH;
		this.height = OBSTACLE_SPRITESHEET_HEIGHT;
        this.spriteSheetX = COLORS[Math.floor(Math.random() * COLORS.length)];
	}

	update()
    {
		this.x -= SPEED;
	}

	draw()
    {
		ctx.drawImage(
            spriteSheet, 
			this.spriteSheetX,
            OBSTACLE_SPRITESHEET_Y,
			OBSTACLE_SPRITESHEET_WIDTH,
            OBSTACLE_SPRITESHEET_HEIGHT,
			this.x,
            this.y,
			this.width,
            this.height,
		);
	}
}