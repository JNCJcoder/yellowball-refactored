spriteSheet.onload = () => {
    canvas.width = SCREEN_WIDTH;
    canvas.height = SCREEN_HEIGHT;

    ctx.fillStyle = "#fff";
    ctx.font = "50px Arial";

    let lastTime = 0;
    let accumulator = 0;
    
    const saveManager = new SaveManager();
    const background = new Background();
    const floor = new Floor(0, 550);
    const obstacles = new ObstacleManager();
    const circle = new Circle(50, 0);
    const hud = new Hud();
    
    let lastHighScore = saveManager.highScore; 

    function changeState(newState)
    {
        if(Game.state == STATES.GAMEOVER)
        {
            obstacles.clearScore();
        }
        else if(Game.state == STATES.PLAYING)
        {
            circle.reset();
            obstacles.reset();
            lastHighScore = saveManager.highScore; 
            saveManager.save(obstacles.score);
        }

        Game.state = newState;
    }

    function update()
    {
        if(Game.state == STATES.MENU)
        {
            circle.update();
            floor.update();

            if(keys.click)
            {
                changeState(STATES.PLAYING);
                keys.click = false;
            }
        }
        else if(Game.state == STATES.GAMEOVER)
        {
            circle.update();
            floor.update();

            if(keys.click)
            {
                changeState(STATES.PLAYING);
                keys.click = false;
            }
        }
        else if(Game.state == STATES.PLAYING)
        {
            floor.update();
            obstacles.update();
            circle.update();

            if(circle.getHit(obstacles.first()))
            {
                obstacles.obstacles.shift();
            }

            if(circle.health == 0)
            {
                changeState(STATES.GAMEOVER);
            }

            if(keys.click)
            {
                circle.jump();
                keys.click = false;
            }
        }
    }

    function draw()
    {
        if(Game.state == STATES.MENU)
        {
            background.draw();
            floor.draw();
            circle.draw();
            hud.drawMenuHud();
        }
        else if(Game.state == STATES.GAMEOVER)
        {
            background.draw();
            floor.draw();
            circle.draw();
            hud.drawGameOverHud(obstacles.score, lastHighScore);
        }
        else if(Game.state == STATES.PLAYING)
        {
            background.draw();
            obstacles.draw();
            floor.draw();
            circle.draw();
            hud.drawPlayingHud(obstacles.score, circle.health);
        }
    }

    function loop(currentTime)
    {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        accumulator += deltaTime;
        
        while (accumulator >= FIXED_TIME)
        {
            update();
            accumulator -= FIXED_TIME;
        }

        draw();

        window.requestAnimationFrame(loop);
    }

    window.requestAnimationFrame(loop);
}

canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    keys.click = true;
});

canvas.addEventListener("pointerup", (event) => {
    event.preventDefault();
    keys.click = false;
});