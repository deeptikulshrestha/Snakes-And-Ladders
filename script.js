const board = document.getElementById("board");
const turnText = document.getElementById("turn");
const diceResult = document.getElementById("diceResult");

let cells = [];
let playerPositions = [1, 1];
let currentPlayer = 0;

const snakes = {
  16: 6,
  48: 30,
  62: 19,
  88: 24,
  95: 56,
  97: 78
};

const ladders = {
  3: 22,
  8: 26,
  20: 29,
  27: 55,
  50: 91,
  72: 96
};

function createBoard() {
  let flip = false;
  for (let row = 9; row >= 0; row--) {
    for (let col = 0; col < 10; col++) {
      let number = row * 10 + (flip ? 9 - col + 1 : col + 1);
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = "cell-" + number;

      // Add number
      const numberLabel = document.createElement("span");
      numberLabel.textContent = number;
      cell.appendChild(numberLabel);

      // Add 🐍 Snake emoji
      if (snakes[number]) {
        const snakeIcon = document.createElement("div");
        snakeIcon.textContent = "🐍";
        snakeIcon.classList.add("icon");
        cell.appendChild(snakeIcon);
      }

      // Add 🪜 Ladder emoji
      if (ladders[number]) {
        const ladderIcon = document.createElement("div");
        ladderIcon.textContent = "🪜";
        ladderIcon.classList.add("icon");
        cell.appendChild(ladderIcon);
      }

      board.appendChild(cell);
      cells[number] = cell;
    }
    flip = !flip;
  }
}

function drawPlayers() {
  // Clear previous players but preserve icons and numbers
  cells.forEach(cell => {
    const oldP1 = cell.querySelector('.player1');
    const oldP2 = cell.querySelector('.player2');
    if (oldP1) oldP1.remove();
    if (oldP2) oldP2.remove();
  });

  // Add player 1
  const p1 = document.createElement("div");
  p1.className = "player1";
  cells[playerPositions[0]].appendChild(p1);

  // Add player 2
  const p2 = document.createElement("div");
  p2.className = "player2";
  cells[playerPositions[1]].appendChild(p2);
}

function rollDice() {
  const roll = Math.floor(Math.random() * 6) + 1;
  diceResult.textContent = `Rolled a ${roll}`;
  let newPosition = playerPositions[currentPlayer] + roll;

  if (newPosition > 100) {
    newPosition = playerPositions[currentPlayer]; // stay in place
  }

  // Check ladders
  if (ladders[newPosition]) {
    newPosition = ladders[newPosition];
  }

  // Check snakes
  if (snakes[newPosition]) {
    newPosition = snakes[newPosition];
  }

  playerPositions[currentPlayer] = newPosition;
  drawPlayers();

  if (newPosition === 100) {
    setTimeout(() => {
      alert(`🎉 Player ${currentPlayer + 1} wins!`);
      resetGame();
    }, 100);
    return;
  }

  currentPlayer = currentPlayer === 0 ? 1 : 0;
  turnText.textContent = `Player ${currentPlayer + 1}'s Turn`;
}

function resetGame() {
  playerPositions = [1, 1];
  currentPlayer = 0;
  turnText.textContent = "Player 1's Turn";
  drawPlayers();
}

createBoard();
drawPlayers();

