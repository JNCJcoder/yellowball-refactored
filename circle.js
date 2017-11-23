const CIRCLE_SPRITESHEET_X = 618;
const CIRCLE_SPRITESHEET_Y = 16;
const CIRCLE_SPRITESHEET_WIDTH = 87;
const CIRCLE_SPRITESHEET_HEIGHT = 87;

const FLOOR_LOCATION_Y = 550;

class Circle
{
    constructor(x, y)
    {
        this.x = x;
        this.y = y;
	    this.rotation = 0;
		this.health = 3;
	    this.speed = 0;
	    this.jumps = 0;
	    this.width = CIRCLE_SPRITESHEET_WIDTH;
	    this.height = CIRCLE_SPRITESHEET_HEIGHT;
        this.halfSize = this.height / 2;
	}
	
	draw()
    {
		ctx.save();
		ctx.translate(this.x + this.halfSize, this.y + this.halfSize);
		ctx.rotate(this.rotation);
		ctx.drawImage(
			spriteSheet,
			CIRCLE_SPRITESHEET_X,
			CIRCLE_SPRITESHEET_Y,
			CIRCLE_SPRITESHEET_WIDTH,
			CIRCLE_SPRITESHEET_HEIGHT,
			-this.halfSize,
			-this.halfSize,
			this.width,
			this.height,
		);
		ctx.restore();
	}

	update()
    {
		this.speed += GRAVITY;
		this.y += this.speed;
		this.rotation += ROTATION_SPEED;

		if (this.y > FLOOR_LOCATION_Y - this.height && Game.state != STATES.GAMEOVER)
        {
			this.y = FLOOR_LOCATION_Y - this.height;
			this.jumps = 0;
			this.speed = 0;
		}
	}

	reset()
    {
		this.health = 3;
		this.speed = 0;
		this.y = 0;
		this.jumps = 0;
	}

	getHit(Obstacle)
    {
		const hit = (Obstacle.x <= this.x + this.width &&
            this.x <= Obstacle.x + Obstacle.width &&
            Obstacle.y <= this.y + this.height);

		if(hit)
		{
			this.health--;
		}

		return hit;
	}

	jump()
    {
		if (this.jumps < MAX_JUMP)
        {
			this.speed = -JUMP_FORCE;
			this.jumps++;
		}
	}
}