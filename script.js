
const currentCountEl = document.getElementById('current-count');
const cyclesEl = document.getElementById('cycles');
const limitInput = document.getElementById('limit-input');

const btnInc = document.getElementById('btn-increment');
const btnDec = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');


let currentCount = 0;
let limit = parseInt(limitInput.value);


function updateDisplay() {
    currentCountEl.textContent = currentCount;


    const cyclesCompleted = Math.floor(currentCount / limit);
    cyclesEl.textContent = cyclesCompleted;
}


limitInput.addEventListener('change', (e) => {
    limit = parseInt(e.target.value);
    updateDisplay();
});


btnInc.addEventListener('click', () => {
    currentCount++;


    if (currentCount % limit === 0) {
        if (navigator.vibrate) navigator.vibrate(200);
    }

    updateDisplay();
});


btnDec.addEventListener('click', () => {
    if (currentCount > 0) {
        currentCount--;
        updateDisplay();
    }
});


btnReset.addEventListener('click', () => {
    const confirmReset = confirm("Are you sure you want to reset the counter to 0?");
    if (confirmReset) {
        currentCount = 0;
        updateDisplay();
    }
});


updateDisplay();