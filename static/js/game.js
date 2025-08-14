console.log("game.js loaded");
const gameOverlay = document.getElementById("gameOverlay");
const turnText = document.getElementById("turnText");
const roundResult = document.getElementById("roundResult");
const scoreText = document.getElementById("scoreText");
const choiceButtons = document.querySelectorAll(".choice-btn");
const pickDestinationBtn = document.getElementById("pickDestinationBtn");

let currentPlayer="Oma";
let roundsPlayed=0;
let omaScore=0;
let fizScore=0;
let omaChoice="";
let fizChoice="";

document.addEventListener('DOMContentLoaded', function(){
    const gameButton = document.getElementById('startGameBtn');
    if (gameButton){
        console.log("Game button found");
        gameButton.addEventListener('click', startGame);
    } else {
        console.log("Game button NOT found");
    }
});

function startGame(){
    console.log("StartGame clicked");
    resetGame();
    document.getElementById('gameOverlay').classList.remove('hidden');
    updateTurn();
}

choiceButtons.forEach(btn =>{
    btn.addEventListener("click", () => {
        if (currentPlayer === "Oma") {
            omaChoice = btn.dataset.choice;
            currentPlayer = "Fiz";
            updateTurn();
        } else {
            fizChoice = btn.dataset.choice;
            checkWinner();
        }
    });
});

function checkWinner(){
    let result="";
    if (omaChoice === fizChoice){
        result = "It's a tie!";
    } else if(
        (omaChoice === "rock" && fizChoice === "scissors") ||
        (omaChoice === "paper" && fizChoice === "rock") ||
        (omaChoice === "scissors" && fizChoice === "paper")
    ) {
        result="Oma wins this round!";
        omaScore++;
    } else {
        result = "Fiz wins this round !";
        fizScore++;
    }

    roundsPlayed++;
    roundResult.textContent = result;
    scoreText.textContent = `Oma: ${omaScore} | Fiz: ${fizScore}`;

    if (omaScore === 2 || fizScore === 2 || roundsPlayed === 3){
        endGame();
    } else {
        currentPlayer = "Oma";
        updateTurn();
    }
}

function updateTurn() {
    turnText.textContent = `${currentPlayer}'s turn`;
}

function endGame() {
    if (omaScore > fizScore) {
        roundResult.textContent = "Oma wins the game!";
    } else if (fizScore > omaScore) {
        roundResult.textContent = "Fiz wins the game!";
    } else {
        roundResult.textContent = "It's a draw!";
    }
    pickDestinationBtn.classList.remove("hidden");
}

function resetGame() {
    roundsPlayed = 0;
    omaScore = 0;
    fizScore = 0;
    omaChoice = "";
    fizChoice = "";
    currentPlayer = "Oma";
    roundResult.textContent = "";
    scoreText.textContent="";
    pickDestinationBtn.classList.add("hidden");
}

pickDestinationBtn.addEventListener("click", () => {
    const snack_spots=[
        "Kiligrils",
        "Buymore",
        "Furst cafe",
        "Any nice spot fiz knows",
        "OPIC store"
    ];
    const choice=snack_spots[Math.floor(Math.random() * snack_spots.length)];
    alert(`Snack spot: ${choice}`);
});