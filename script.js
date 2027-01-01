const countdown = document.getElementById('countdown');
const startBtn = document.getElementById('start-btn');

let count = 10;
let timer;

startBtn.addEventListener("click", startCountdown);

function startCountdown() {
    count = 10;
    countdown.textContent = count;

    startBtn.disabled = true;
    startBtn.textContent = "Counting Down...";

    timer = setInterval(() => {
        count--;
        
        if (count > 0) {
            countdown.textContent = count;
        } else {
            clearInterval(timer);
            console.log("Happy New Year!");
        }
    }, 1000);
}