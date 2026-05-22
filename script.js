let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

function startTimer() {
    // Save execution timestamp minus any previously accrued time
    startTime = Date.now() - elapsedTime;
    
    // Run update sequence every 10 milliseconds
    timerInterval = setInterval(updateTime, 10);
    
    // Manage button states
    startBtn.disabled = true;
    pauseBtn.disabled = false;
}

function pauseTimer() {
    clearInterval(timerInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

function resetTimer() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    
    timeDisplay.innerHTML = '00:00:00.<span class="ms">00</span>';
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    
    // Extract time increments from milliseconds total
    let totalSeconds = Math.floor(elapsedTime / 1000);
    let totalMinutes = Math.floor(totalSeconds / 60);
    let totalHours = Math.floor(totalMinutes / 60);
    
    // Extract remaining parts for clean layout strings
    let ms = Math.floor((elapsedTime % 1000) / 10); // Format to 2 digits
    let secs = totalSeconds % 60;
    let mins = totalMinutes % 60;
    let hrs = totalHours;

    // Pad single digits with zero prefixes
    let formattedHrs = String(hrs).padStart(2, '0');
    let formattedMins = String(mins).padStart(2, '0');
    let formattedSecs = String(secs).padStart(2, '0');
    let formattedMs = String(ms).padStart(2, '0');

    // Inject back into display container
    timeDisplay.innerHTML = `${formattedHrs}:${formattedMins}:${formattedSecs}.<span class="ms">${formattedMs}</span>`;
}