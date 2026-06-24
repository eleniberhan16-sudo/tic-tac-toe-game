const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetButton = document.getElementById("resetButton");
const cells = Array.from(document.querySelectorAll(".cell"));

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let boardState = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function updateStatus(message) {
  statusElement.textContent = message;
}

function checkWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (
      boardState[a] &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    ) {
      return boardState[a];
    }
  }
  return boardState.includes("") ? null : "draw";
}

function handleCellClick(event) {
  const clickedCell = event.target;
  const cellIndex = Number(clickedCell.dataset.index);

  if (!gameActive || boardState[cellIndex]) {
    return;
  }

  boardState[cellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;

  const winner = checkWinner();
  if (winner) {
    gameActive = false;
    if (winner === "draw") {
      updateStatus("It’s a draw!");
    } else {
      updateStatus(`${winner} wins!`);
      highlightWinningCells(winner);
    }
    disableBoard();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`${currentPlayer}’s turn`);
}

function highlightWinningCells(player) {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (
      boardState[a] === player &&
      boardState[b] === player &&
      boardState[c] === player
    ) {
      [a, b, c].forEach((index) => {
        cells[index].classList.add("winner");
      });
      return;
    }
  }
}

function disableBoard() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function resetGame() {
  boardState = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("winner");
  });
  updateStatus("X starts");
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
resetButton.addEventListener("click", resetGame);
