class ObstacleManager
{
    constructor()
    {
        this.obstacles = []
        this.delay = 0;
        this.score = 0;
    }

    first()
    {
        return this.obstacles[0];
    }

    insert()
    {
		if (this.delay > 0)
        {
			this.delay--;
			return;
		}

		this.obstacles.push(new Obstacle(600, 550));
	  
		this.delay = 30 + Math.floor(Math.random() * 20);
	}

    update()
    {
        this.insert();

        for (const obstacle of this.obstacles)
        {
            obstacle.update();
        }

        if((this.obstacles[0].x + this.obstacles[0].width) < 0)
        {
            this.obstacles.shift();
            this.score++;
        }
    }

    draw()
    {
        for (const obstacle of this.obstacles)
        {
            obstacle.draw();
        }
    }

    clearScore()
    {
        this.score = 0;
    }

    reset()
    {
		this.obstacles = [];
        this.delay = 0;
	}
}