class SaveManager
{
    constructor()
    {
        this.highScore = (localStorage.getItem('record') || 0);
    }

    save(score)
    {
        if(score > this.highScore)
        {
            localStorage.setItem('record', score);
            this.highScore = score;
        }
    }
}