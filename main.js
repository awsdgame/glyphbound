const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let rune = []; // target points
let drawnPath = [];
let isDrawing = false;
let gameOver = false;
let timer = 10;
let score = 0;

// Generate a rune pattern (random points around a circle)
function generateRune() {
  rune = [];
  const points = 5 + Math.floor(Math.random() * 3); // 5-7 points
  const radius = 120;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (let i = 0; i < points; i++) {
    const angle = (Math.PI * 2 / points) * i;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    rune.push({ x, y });
  }
}

// Mouse events
canvas.addEventListener("mousedown", e => {
  if (gameOver) return;
  isDrawing = true;
  drawnPath = [];
});

canvas.addEventListener("mousemove", e => {
  if (!isDrawing) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  drawnPath.push({ x, y });
});

canvas.addEventListener("mouseup", e => {
  isDrawing = false;
  checkRuneMatch();
});

// Reset game
document.getElementById("resetBtn").addEventListener("click", resetGame);

function resetGame() {
  score = 0;
  timer = 10;
  gameOver = false;
  generateRune();
  startTimer();
}

// Check if drawn path matches the rune roughly
function checkRuneMatch() {
  if (drawnPath.length < 2) return;

  let matchCount = 0;
  rune.forEach(point => {
    for (let p of drawnPath) {
      const dx = p.x - point.x;
      const dy = p.y - point.y;
      if (Math.sqrt(dx*dx + dy*dy) < 30) {
        matchCount++;
        break;
      }
    }
  });

  if (matchCount >= rune.length * 0.7) {
    score++;
    timer += 5;
    generateRune();
    drawnPath = [];
  }
}

// Timer countdown
function startTimer() {
  const interval = setInterval(() => {
    if (gameOver) {
      clearInterval(interval);
      return;
    }
    timer--;
    if (timer <= 0) {
      gameOver = true;
      clearInterval(interval);
      alert("Time’s up! Final Score: " + score);
    }
  }, 1000);
}

// Draw
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Rune points
  ctx.strokeStyle = "cyan";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rune[0].x, rune[0].y);
  for (let i = 1; i < rune.length; i++) {
    ctx.lineTo(rune[i].x, rune[i].y);
  }
  ctx.closePath();
  ctx.stroke();

  // Drawn path
  ctx.strokeStyle = "lime";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (drawnPath.length > 0) {
    ctx.moveTo(drawnPath[0].x, drawnPath[0].y);
    for (let i = 1; i < drawnPath.length; i++) {
      ctx.lineTo(drawnPath[i].x, drawnPath[i].y);
    }
  }
  ctx.stroke();

  // HUD
  ctx.fillStyle = "white";
  ctx.font = "18px Arial";
  ctx.fillText("Score: " + score, 10, 20);
  ctx.fillText("Time: " + timer, 10, 40);

  if (gameOver) {
    ctx.fillStyle = "red";
    ctx.font = "30px Arial";
    ctx.fillText("GAME OVER", canvas.width / 2 - 80, canvas.height / 2);
  }

  requestAnimationFrame(draw);
}

// Init
generateRune();
startTimer();
draw();
