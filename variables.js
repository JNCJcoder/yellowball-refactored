const canvas = document.getElementById("canvas");
const ctx = canvas.getContext('2d');
const spriteSheet = new Image();
spriteSheet.src = "assets/sheet.png";

const Game = {
    state: 0,
    level: 0,
};

const keys = {
    click: false
}

const SCREEN_WIDTH = 600;
const SCREEN_HEIGHT = 600;
const SCREEN_HALF_WIDTH = SCREEN_WIDTH / 2;
const SCREEN_HALF_HEIGHT = SCREEN_HEIGHT / 2;

const FIXED_FPS = 60;
const FIXED_TIME = 1000 / FIXED_FPS;

const GRAVITY = 1.6;
const SPEED = 6;
const ROTATION_SPEED = Math.PI / 180 * SPEED;
const MAX_JUMP = 3;
const JUMP_FORCE = 23.6;

const STATES = {
    MENU: 0,
    PLAYING: 1,
    GAMEOVER: 2,
};
  
