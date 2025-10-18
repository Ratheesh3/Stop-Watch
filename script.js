let timer;
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0; // New
let isRunning = false;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");
const modeToggle = document.getElementById("modeToggle");
const beepSound = document.getElementById("beepSound");

// Format numbers with leading zeros
function pad(n, digits = 2) {
  return n.toString().padStart(digits, "0");
}

// Update display with milliseconds
function updateDisplay() {
  display.innerText = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(Math.floor(milliseconds/10))}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds += 10;
      if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10); // Update every 10ms for smooth display
  }
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timer);
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  hours = minutes = seconds = milliseconds = 0;
  lapCount = 0;
  lapsList.innerHTML = "";
  updateDisplay();
}

function addLap() {
  if (isRunning) {
    lapCount++;
    const lapTime = display.innerText;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    lapsList.prepend(li);
  }
}

function stopBeep() {
  beepSound.play();
}

// Dark/Light mode toggle
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    modeToggle.textContent = "☀️ Light Mode";
  } else {
    modeToggle.textContent = "🌙 Dark Mode";
  }
});

// Event listeners
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

updateDisplay();
