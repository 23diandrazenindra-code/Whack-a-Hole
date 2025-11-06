const boxes = document.querySelectorAll('.box');
const scoreDisplay = document.getElementById('score');
const gameOverOverlay = document.getElementById('game-over');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

let score = 0;
let activeIndex = null;
let speed = 1000;
let intervalId = null;
let gameActive = true;

// Fungsi menyalakan kotak secara acak
function activateRandomBox() {
    if (!gameActive) return;
    boxes.forEach(box => box.classList.remove('active'));
    const randomIndex = Math.floor(Math.random() * boxes.length);
    boxes[randomIndex].classList.add('active');
    activeIndex = randomIndex;
}

// Fungsi game over
function gameOver() {
    gameActive = false;
    clearInterval(intervalId);
    boxes.forEach(box => box.classList.remove('active'));
    finalScore.textContent = score;
    gameOverOverlay.style.display = 'flex';
}

// Fungsi klik kotak
boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (!gameActive) return;
        const index = parseInt(box.dataset.index);
        if (index === activeIndex) {
            // Klik benar
            score++;
            scoreDisplay.textContent = score;
            activateRandomBox();

            // Tingkatkan kecepatan setiap 5 poin
            if (score % 5 === 0 && speed > 300) {
                speed -= 100;
                clearInterval(intervalId);
                intervalId = setInterval(activateRandomBox, speed);
            }

        } else {
            // Klik salah -> game over
            gameOver();
        }
    });
});

// Tombol restart
restartBtn.addEventListener('click', () => {
    score = 0;
    scoreDisplay.textContent = score;
    speed = 1000;
    gameActive = true;
    gameOverOverlay.style.display = 'none';
    activateRandomBox();
    clearInterval(intervalId);
    intervalId = setInterval(activateRandomBox, speed);
});

// Mulai game pertama kali
activateRandomBox();
intervalId = setInterval(activateRandomBox, speed);
