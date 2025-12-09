const board = document.getElementById("board");
const status1 = document.getElementById("status");

let cells = [];
let boardState = Array(9).fill(null);
let currentPlayer = "X";



function resetGame() {
    console.log("game reset");
}

function createBoard() {
    board.innerHTML="";
    console.log("board created");
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleMove);
        board.appendChild(cell);
        cells.push(cell);
    }
}

function checkWin() {
    const winPatterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;

        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {

            return pattern;
        }
    }
    return null;
}

function disableBoard() {
    cells.forEach(cell => cell.removeEventListener("click", handleMove));
}
function handleMove(event) {
    const index = event.target.dataset.index;
    console.log(index);
    if (!boardState[index]) {
        boardState[index] = currentPlayer;
        event.target.textContent = currentPlayer;
        if (currentPlayer=== "X"){
            event.target.classList.add("player-x");
        }else{
            event.target.classList.add("player-o");
        }
const winningCombo = checkWin();                
if (winningCombo) {                             
    status1.textContent = `Player ${currentPlayer} Wins!`;

    winningCombo.forEach(index =>               
        cells[index].classList.add("winner")
    );

    disableBoard();
    return;
}


        if(boardState.every(cell=>cell)){
            status1.textContent="it is a draw"
            return;
        }
    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status1.textContent = `Player ${currentPlayer} turn`;
}
createBoard();
function resetGame(){
    boardState.fill(null);
    cells=[];
    status1.textContent = `Player ${currentPlayer} turn`;
    createBoard();
}

