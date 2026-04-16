const albums = [
  { name: "good kid maad city", img: "images/GKMC.png" },
  { name: "wolf", img: "images/Wolf.jpg" },
  { name: "blonde", img: "images/Blonde.png" },
  { name: "starboy", img: "images/Starboy.jpg" },
  { name: "nevermind", img: "images/Nirvana.png" }
];

const quiz = document.getElementById("quiz");
const game = document.getElementById("game");
const cover = document.getElementById("cover");
const answer = document.getElementById("answer");
const result = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const requiredDisplay = document.getElementById("required");
const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");

let current = 0;
let playerX = 175;
let score = 0;
let gameRunning = false;
let blockTimer;
let speed = 5;
let requiredScore = 5;

function loadAlbum() {
  cover.src = albums[current].img;
  answer.value = "";
  result.textContent = "";
}

loadAlbum();


function checkAnswer() {
  const val = answer.value.toLowerCase().trim();

  if (val === albums[current].name) {
    current++;

    if (current >= albums.length) {
      alert("Nyertél!!!");
      current = 0;
    }

    loadAlbum();
  } else {
    startGame();
  }
}

window.addEventListener("keydown", (e) => {
  if (!gameRunning) return;

  if (e.key === "ArrowLeft" && playerX > 0) playerX -= 20;
  if (e.key === "ArrowRight" && playerX < 350) playerX += 20;

  player.style.left = playerX + "px";
});

function startGame() {
  quiz.style.display = "none";
  game.style.display = "block";

  gameRunning = true;
  score = 0;
  speed = 5;
  playerX = 175;
  player.style.left = playerX + "px";

  requiredScore = (current + 1) * 5;
  requiredDisplay.textContent = requiredScore;
  scoreDisplay.textContent = score;

  clearInterval(blockTimer);

  blockTimer = setInterval(spawnBlock, 700);
}

function spawnBlock() {
  const block = document.createElement("div");
  block.classList.add("block");

  let x = Math.random() * 360;
  block.style.left = x + "px";
  gameArea.appendChild(block);

  let y = 0;

  const fall = setInterval(() => {
    if (!gameRunning) {
      clearInterval(fall);
      return;
    }

    y += speed;
    block.style.top = y + "px";

    const p = player.getBoundingClientRect();
    const b = block.getBoundingClientRect();

    if (
      b.left < p.right &&
      b.right > p.left &&
      b.top < p.bottom &&
      b.bottom > p.top
    ) {
      endGame(false);
    }

    if (y > 500) {
      block.remove();
      score++;
      scoreDisplay.textContent = score;
      clearInterval(fall);

      if (score >= requiredScore) {
        endGame(true);
      }
    }
  }, 20);
}

function endGame(win) {
  gameRunning = false;
  clearInterval(blockTimer);

  document.querySelectorAll(".block").forEach(b => b.remove());

  if (win) {
    alert("Sikerült! vissza a kvízhez");
    game.style.display = "none";
    quiz.style.display = "block";
  } else {
    alert("Vesztettél! próbáld újra");
    startGame();
  }
}