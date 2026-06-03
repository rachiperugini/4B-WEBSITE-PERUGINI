let currentSymbol = "X";
let isGameOver = false;
let moveCounter = 0;
let activePlayer = "Giocatore";
let trisMatrix = [
[null, null, null],
[null, null, null],
[null, null, null]
];

inizializzaGioco();

function inizializzaGioco() {
isGameOver = false;
moveCounter = 0;
trisMatrix = [
[null, null, null],
[null, null, null],
[null, null, null]
];

document.getElementById("btn-reset").style.display = "none";

for (let i = 0; i < 3; i++) {
for (let j = 0; j < 3; j++) {
let cellId = 'cell-' + i + '-' + j;
let bottone = document.getElementById(cellId);
if (bottone) {

bottone.innerHTML = "";
bottone.disabled = false;
}
}
}

if (Math.random() < 0.5) {
activePlayer = "Giocatore";
currentSymbol = "X";
document.getElementById("messaggio-turno").innerHTML = "Tocca a te! Fai la tua mossa (X)";
} else {
activePlayer = "Computer";
currentSymbol = "O";
document.getElementById("messaggio-turno").innerHTML = "Il Computer sta pensando...";
setTimeout(mossaComputer, 600);
}
}

function setSymbol(i, j) {
if (isGameOver || activePlayer !== "Giocatore" || trisMatrix[i][j] !== null) {
return;
}

registraMossa(i, j);

if (!isGameOver) {
activePlayer = "Computer";
currentSymbol = "O";
document.getElementById("messaggio-turno").innerHTML = "Il Computer sta pensando...";
setTimeout(mossaComputer, 600);
}
}

function mossaComputer() {
if (isGameOver) return;

let celleLibere = [];
for (let i = 0; i < 3; i++) {
for (let j = 0; j < 3; j++) {
if (trisMatrix[i][j] === null) {
celleLibere.push({ riga: i, colonna: j });
}
}
}

if (celleLibere.length > 0) {
let indiceCasuale = Math.floor(Math.random() * celleLibere.length);
let mossaScelta = celleLibere[indiceCasuale];

registraMossa(mossaScelta.riga, mossaScelta.colonna);

if (!isGameOver) {
activePlayer = "Giocatore";
currentSymbol = "X";
document.getElementById("messaggio-turno").innerHTML = "Tocca a te! Fai la tua mossa (X)";
}
}
}

function registraMossa(i, j) {
trisMatrix[i][j] = currentSymbol;
let cellId = 'cell-' + i + '-' + j;
let clickedCell = document.getElementById(cellId);
if (clickedCell) {
clickedCell.innerHTML = currentSymbol;
clickedCell.disabled = true;
}
moveCounter++;


check();

if (!isGameOver && (moveCounter === 9 || hasEmptyCells() === false)) {
isGameOver = true;
document.getElementById("messaggio-turno").innerHTML = "Partita terminata: Pareggio!";
document.getElementById("btn-reset").style.display = "inline-block";
alert("Pareggio!");
}
}

function hasEmptyCells() {
for (let i = 0; i < 3; i++) {
for (let j = 0; j < 3; j++) {
if (trisMatrix[i][j] == null) {
return true;
}
}
}
return false;
}

function check() {
let cond1 = trisMatrix[0][0] !== null && trisMatrix[0][0] === trisMatrix[0][1] && trisMatrix[0][1] === trisMatrix[0][2];
let cond2 = trisMatrix[1][0] !== null && trisMatrix[1][0] === trisMatrix[1][1] && trisMatrix[1][1] === trisMatrix[1][2];
let cond3 = trisMatrix[2][0] !== null && trisMatrix[2][0] === trisMatrix[2][1] && trisMatrix[2][1] === trisMatrix[2][2];

let cond4 = trisMatrix[0][0] !== null && trisMatrix[0][0] === trisMatrix[1][0] && trisMatrix[1][0] === trisMatrix[2][0];
let cond5 = trisMatrix[0][1] !== null && trisMatrix[0][1] === trisMatrix[1][1] && trisMatrix[1][1] === trisMatrix[2][1];
let cond6 = trisMatrix[0][2] !== null && trisMatrix[0][2] === trisMatrix[1][2] && trisMatrix[1][2] === trisMatrix[2][2];

let cond7 = trisMatrix[0][0] !== null && trisMatrix[0][0] === trisMatrix[1][1] && trisMatrix[1][1] === trisMatrix[2][2];
let cond8 = trisMatrix[0][2] !== null && trisMatrix[0][2] === trisMatrix[1][1] && trisMatrix[1][1] === trisMatrix[2][0];

if (cond1 || cond2 || cond3 || cond4 || cond5 || cond6 || cond7 || cond8) {
isGameOver = true;

if (activePlayer === "Giocatore") {
document.getElementById("messaggio-turno").innerHTML = "Vittoria! Hai battuto il computer!";
alert("Complimenti, hai vinto!");
} else {
document.getElementById("messaggio-turno").innerHTML = "Il Computer ha fatto Tris!";
alert("Ha vinto il Computer!");
}
document.getElementById("btn-reset").style.display = "inline-block";
}
}
