const FLOOR_SPRITESHEET_X = 0;
const FLOOR_SPRITESHEET_Y = 604;
const FLOOR_SPRITESHEET_WIDTH = 600;
const FLOOR_SPRITESHEET_HEIGHT = 54;

const FLOOR_MOVEMENT = 30;

class Floor
{
	constructor(x, y)
    {
        this.x = x;
        this.y = y;
		this.width = FLOOR_SPRITESHEET_WIDTH;
		this.height = FLOOR_SPRITESHEET_HEIGHT;
	}

	draw()
    {
		ctx.drawImage(
			spriteSheet,
			FLOOR_SPRITESHEET_X,
			FLOOR_SPRITESHEET_Y,
			FLOOR_SPRITESHEET_WIDTH,
			FLOOR_SPRITESHEET_HEIGHT,
			this.x,
			this.y,
			this.width,
			this.height,
		);

		ctx.drawImage(
			spriteSheet,
			FLOOR_SPRITESHEET_X,
			FLOOR_SPRITESHEET_Y,
			FLOOR_SPRITESHEET_WIDTH,
			FLOOR_SPRITESHEET_HEIGHT,
			this.x + this.width,
			this.y,
			this.width,
			this.height,
		);
	}

	update()
    {
		this.x -= SPEED;

    	if (this.x <= -FLOOR_MOVEMENT)
        {
      		this.x += FLOOR_MOVEMENT;
    	}
	}
}
