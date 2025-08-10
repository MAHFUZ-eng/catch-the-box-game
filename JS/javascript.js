
  const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");
const scoreBoard = document.getElementById("scoreBoard");
const touchControls = document.getElementById("touchControls");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let basket = { x: 270, y: 350, width: 60, height: 20, speed: 7 };
let box = { x: Math.random() * 560, y: 0, width: 40, height: 40, speed: 4 };
let keys = {};
let score = 0;

let leftPressed = false;
let rightPressed = false;

// Keyboard input
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});
document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// Touch buttons input
leftBtn.addEventListener("touchstart", e => {
  e.preventDefault();
  leftPressed = true;
});
leftBtn.addEventListener("touchend", e => {
  e.preventDefault();
  leftPressed = false;
});

rightBtn.addEventListener("touchstart", e => {
  e.preventDefault();
  rightPressed = true;
});
rightBtn.addEventListener("touchend", e => {
  e.preventDefault();
  rightPressed = false;
});

function update() {
  // Move basket left/right with keyboard or touch
  if (keys["ArrowLeft"] || leftPressed) basket.x -= basket.speed;
  if (keys["ArrowRight"] || rightPressed) basket.x += basket.speed;

  // Keep basket inside canvas
  if (basket.x < 0) basket.x = 0;
  if (basket.x > canvas.width - basket.width) basket.x = canvas.width - basket.width;

  // Move box down
  box.y += box.speed;

  // Check if basket caught the box
  if (
    box.y + box.height >= basket.y &&
    box.x + box.width > basket.x &&
    box.x < basket.x + basket.width
  ) {
    score++;
    resetBox();
  }

  // Reset box & score if missed
  if (box.y > canvas.height) {
    score = 0;
    resetBox();
  }
}

function resetBox() {
  box.x = Math.random() * (canvas.width - box.width);
  box.y = 0;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw basket (green)
  ctx.fillStyle = "lime";
  ctx.fillRect(basket.x, basket.y, basket.width, basket.height);

  // Draw falling box (red)
  ctx.fillStyle = "red";
  ctx.fillRect(box.x, box.y, box.width, box.height);
}

function gameLoop() {
  update();
  draw();
  scoreBoard.textContent = "Score: " + score;
  requestAnimationFrame(gameLoop);
}

startButton.addEventListener("click", () => {
  startScreen.style.display = "none";
  canvas.style.display = "block";
  scoreBoard.style.display = "block";
  touchControls.style.display = "flex";
  score = 0;
  resetBox();
  gameLoop();
});
