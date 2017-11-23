const BACKGROUND_SPRITESHEET_X = 0;
const BACKGROUND_SPRITESHEET_Y = 0;
const BACKGROUND_SPRITESHEET_WIDTH = 600;
const BACKGROUND_SPRITESHEET_HEIGHT = 600;

class Background
{
	constructor()
    {
        this.x = 0;
        this.y = 0;
        this.width = SCREEN_WIDTH;
        this.height = SCREEN_HEIGHT;
	}

	draw()
    {
		ctx.drawImage(
			spriteSheet,
			BACKGROUND_SPRITESHEET_X,
			BACKGROUND_SPRITESHEET_Y,
			BACKGROUND_SPRITESHEET_WIDTH,
			BACKGROUND_SPRITESHEET_HEIGHT,
			this.x,
			this.y,
			this.width,
			this.height,
		);
	}
}