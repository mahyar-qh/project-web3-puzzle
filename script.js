const board = document.getElementById("board");
const restartBtn = document.getElementById("restartBtn");

let tiles = [];
let emptyIndex = 8;

function startGame() {
  tiles = Array.from({ length: 9 }, (_, i) => i);
  shuffleTiles();
  drawBoard();
}

function drawBoard() {
  board.innerHTML = "";
  tiles.forEach((num, i) => {
    const div = document.createElement("div");
    div.classList.add("tile");
    const x = (num % 3) * -100;
    const y = Math.floor(num / 3) * -100;
    div.style.backgroundPosition = `${x}px ${y}px`;

    if (num === 8) {
      div.classList.add("empty");
      emptyIndex = i;
    } else {
      div.addEventListener("click", () => moveTile(i));
    }

    board.appendChild(div);
  });
}

function moveTile(i) {
  const near = getNeighbors(emptyIndex);
  if (near.includes(i)) {
    [tiles[emptyIndex], tiles[i]] = [tiles[i], tiles[emptyIndex]];
    drawBoard();
    checkWin();
  }
}

function getNeighbors(i) {
  const row = Math.floor(i / 3);
  const col = i % 3;
  const arr = [];
  if (row > 0) arr.push(i - 3);
  if (row < 2) arr.push(i + 3);
  if (col > 0) arr.push(i - 1);
  if (col < 2) arr.push(i + 1);
  return arr;
}

function checkWin() {
  for (let i = 0; i < 9; i++) {
    if (tiles[i] !== i) return;
  }
  setTimeout(() => alert("🎉 پازل سگ کامل شد!"), 100);
}

function shuffleTiles() {
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
}

restartBtn.addEventListener("click", startGame);
startGame();
