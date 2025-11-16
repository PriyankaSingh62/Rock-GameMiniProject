// Game variables
let userScore = 0;
let computerScore = 0;

// DOM elements
const userScoreSpan = document.getElementById('user-score');
const computerScoreSpan = document.getElementById('computer-score');
const resultMessage = document.getElementById('result-message');
const userSelectionText = document.getElementById('user-selection');
const computerSelectionText = document.getElementById('computer-selection');
const resetBtn = document.getElementById('reset-btn');

// Choice buttons
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

// Game choices
const choices = ['rock', 'paper', 'scissors'];
const emojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

// Event listeners
rockBtn.addEventListener('click', () => playGame('rock'));
paperBtn.addEventListener('click', () => playGame('paper'));
scissorsBtn.addEventListener('click', () => playGame('scissors'));
resetBtn.addEventListener('click', resetGame);

// Computer choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Determine winner
function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'draw';
    }
    
    if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }
    
    return 'lose';
}

// Update UI
function updateUI(result, userChoice, computerChoice) {
    // Update selections
    userSelectionText.textContent = `Your choice: ${emojis[userChoice]}`;
    computerSelectionText.textContent = `Computer choice: ${emojis[computerChoice]}`;
    
    // Update result message
    switch(result) {
        case 'win':
            resultMessage.textContent = '🎉 You Win!';
            resultMessage.className = 'win';
            userScore++;
            userScoreSpan.textContent = userScore;
            break;
        case 'lose':
            resultMessage.textContent = '😔 You Lose!';
            resultMessage.className = 'lose';
            computerScore++;
            computerScoreSpan.textContent = computerScore;
            break;
        case 'draw':
            resultMessage.textContent = '🤝 It\'s a Draw!';
            resultMessage.className = 'draw';
            break;
    }
}

// Play game
function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(userChoice, computerChoice);
    updateUI(result, userChoice, computerChoice);
}

// Reset game
function resetGame() {
    userScore = 0;
    computerScore = 0;
    userScoreSpan.textContent = '0';
    computerScoreSpan.textContent = '0';
    resultMessage.textContent = 'Make your choice!';
    resultMessage.className = '';
    userSelectionText.textContent = 'Your choice: -';
    computerSelectionText.textContent = 'Computer choice: -';
}

// Initialize game
resetGame();