const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const winnerMessage = document.getElementById('winner-message');
const restartBtn = document.getElementById('restartBtn');

let isXturn = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8], // Rows
  [0,3,6], [1,4,7], [2,5,8], // Columns
  [0,4,8], [2,4,6]           // Diagonals
];

function startGame() {
  cells.forEach(cell => {
    cell.classList.remove('taken');
    cell.textContent = '';
    cell.addEventListener('click', handleClick, { once: true });
  });
  winnerMessage.textContent = '';
  winnerMessage.classList.add('hidden');
  isXturn = true;
}

function handleClick(e) {
  const cell = e.target;
  const currentPlayer = isXturn ? 'X' : 'O';
  cell.textContent = currentPlayer;
  cell.classList.add('taken');

  if (checkWin(currentPlayer)) {
    endGame(${currentPlayer} wins!);
  } else if (isDraw()) {
    endGame("It's a draw!");
  } else {
    isXturn = !isXturn;
  }
}

function checkWin(player) {
  return winningCombos.some(combo => {
    return combo.every(index => {
      return cells[index].textContent === player;
    });
  });
}

function isDraw() {
  return [...cells].every(cell => cell.textContent !== '');
}

function endGame(message) {
  winnerMessage.textContent = message;
  winnerMessage.classList.remove('hidden');
  cells.forEach(cell => cell.removeEventListener('click', handleClick));
}

restartBtn.addEventListener('click', startGame);

startGame();