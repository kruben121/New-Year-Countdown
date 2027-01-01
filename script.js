const countdown = document.getElementById('countdown');
const startBtn = document.getElementById('start-btn');

const countdownScreen = document.getElementById('countdown-screen');
const celebrationScreen = document.getElementById('celebration-screen');

const restartBtn = document.getElementById('restart-btn');

let count = 10;
let timer;

startBtn.addEventListener("click", startCountdown);
restartBtn.addEventListener("click", restartCountdown);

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
        
            showCelebration();
        }
    }, 1000);
}

function showCelebration() {
    countdownScreen.classList.add("hidden");
    celebrationScreen.classList.remove("hidden");

    launchConfetti();
}

function launchConfetti() {
    confetti ({
        particleCount: 150,
        spread: 100,
        startVelocity: 30,
        origin: { y: 0.6 },
        colors: ["#f5d58e", "#e9c89a", "#f5e0ae", "#e5dece", "#b7cbea"],
        disableForReducedMotion: true
    });
}

function restartCountdown() {
    clearInterval(timer);

    count = 10;
    countdown.textContent = count;
    
    startBtn.disabled = false;
    startBtn.textContent = "Start Countdown";

    celebrationScreen.classList.add("hidden");
    countdownScreen.classList.remove("hidden");

    confetti.reset();
}
