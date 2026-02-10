let timeLeft = 25 * 60; // 25分
let timerId = null;
let isRunning = false;
let isWorkMode = true;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start');
const statusText = document.getElementById('status');
const body = document.body;

function updateDisplay() {
    const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const s = (timeLeft % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
    document.title = `${m}:${s} - Focus Timer`;
}

function toggleTimer() {
    if (isRunning) {
        clearInterval(timerId);
        startBtn.textContent = '再開';
        isRunning = false;
    } else {
        startBtn.textContent = '一時停止';
        isRunning = true;
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft === 0) {
                clearInterval(timerId);
                switchMode();
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    isWorkMode = true;
    timeLeft = 25 * 60;
    startBtn.textContent = 'スタート';
    statusText.textContent = '勉強モード';
    body.className = '';
    updateDisplay();
}

function switchMode() {
    isWorkMode = !isWorkMode;
    timeLeft = isWorkMode ? 25 * 60 : 5 * 60;
    statusText.textContent = isWorkMode ? '勉強モード' : '休憩タイム！';
    startBtn.textContent = 'スタート';
    body.className = isWorkMode ? '' : 'break-mode';
    alert(isWorkMode ? '休憩終了！勉強に戻りましょう。' : 'お疲れ様！5分間休憩してください。');
    updateDisplay();
    isRunning = false;
}