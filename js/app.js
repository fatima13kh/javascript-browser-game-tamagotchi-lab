/*-------------------------------- Constants --------------------------------*/
const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
};




/*---------------------------- Variables (state) ----------------------------*/
let timer;
let gameOver;


/*------------------------ Cached Element References ------------------------*/

//display spans 
const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');

// control buttons
const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const sleepBtnEl = document.getElementById('sleep');

// game message 
const gameMessageEl = document.getElementById('message');

// reset button
const resetBtnEl = document.getElementById('restart');


/*-------------------------------- Functions --------------------------------*/
function init() {

    resetBtnEl.classList.add('hidden');
    gameMessageEl.classList.add('hidden');

    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;

    gameOver = false;

    timer = setInterval(runGame, 2000);

    render();

}

function runGame() {
    updateStates();
    checkGameOver();
    render();
}

function render() {
    boredomStatEl.textContent = state.boredom;
    hungerStatEl.textContent = state.hunger;
    sleepinessStatEl.textContent = state.sleepiness;

    if (gameOver) {
        clearInterval(timer);
        
        gameMessageEl.classList.remove('hidden');
        resetBtnEl.classList.remove('hidden');
    }
}

function getRandomStatIncrease() {
  return Math.floor(Math.random() * 4);
}

function updateStates() {
    state.boredom += getRandomStatIncrease();
    state.hunger += getRandomStatIncrease();
    state.sleepiness += getRandomStatIncrease();
}

function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true;
    }
}

function playBtnClick() {
    state.boredom = 0;

    render();
}

function feedBtnClick() {
  state.hunger = 0;
  render();
}

function sleepBtnClick() {
  state.sleepiness = 0;
  render();
}



/*----------------------------- Event Listeners -----------------------------*/
document.addEventListener('DOMContentLoaded', init);

playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);

resetBtnEl.addEventListener('click', init);
