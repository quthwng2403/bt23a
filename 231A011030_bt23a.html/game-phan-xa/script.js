// Biến lưu mã sinh viên (Hãy thay "MSSV_CUA_BAN" bằng mã sinh viên thật của bạn)
const STUDENT_ID = "231A011030";

// Lấy các phần tử HTML bằng document.getElementById()
const arena = document.getElementById("arena");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const timeInput = document.getElementById("time-input");
const startBtn = document.getElementById("start-btn");
const bgBtn = document.getElementById("bg-btn");
const playerBtn = document.getElementById("player-btn");
const gameOverScreen = document.getElementById("game-over-screen");
const finalScoreDisplay = document.getElementById("final-score");
const presetButtons = document.querySelectorAll(".preset-btn");

// Khai báo các biến trạng thái trò chơi
let score = 0;
let timeLeft = 30;
let isPlaying = false;
let countdownTimer = null;
let moveTargetTimer = null;

// Kích thước mặc định của hình tròn mục tiêu (tính bằng px)
const TARGET_SIZE = 45;

// Hàm chọn nhanh mốc thời gian (10s, 30s, 60s)
function setupPresetButtons() {
    presetButtons.forEach((button) => {
        button.addEventListener("click", () => {
            if (isPlaying) return;
            const selectedTime = button.getAttribute("data-time");
            timeInput.value = selectedTime;
            timeDisplay.textContent = selectedTime;
        });
    });
}

// Hàm bắt đầu trò chơi
function startGame() {
    let customTime = parseInt(timeInput.value);

    if (isNaN(customTime) || customTime <= 0) {
        alert("Vui lòng nhập thời gian chơi hợp lệ (lớn hơn 0 giây)!");
        timeInput.value = 30;
        customTime = 30;
    }

    score = 0;
    timeLeft = customTime;
    isPlaying = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    gameOverScreen.classList.add("hidden");

    startBtn.disabled = true;
    startBtn.textContent = "Đang chơi...";
    timeInput.disabled = true;

    clearInterval(countdownTimer);
    clearInterval(moveTargetTimer);

    spawnTarget();
    startAutoMoveTimer();
    startCountdown();
}

// Hàm sinh mục tiêu hình tròn ngẫu nhiên trong khu vực #arena
function spawnTarget() {
    if (!isPlaying) return;

    removeTarget();

    const target = document.createElement("div");
    target.classList.add("target");

    const arenaWidth = arena.clientWidth;
    const arenaHeight = arena.clientHeight;
    const currentTargetSize = window.innerWidth <= 650 ? 40 : TARGET_SIZE;

    const maxLeft = arenaWidth - currentTargetSize;
    const maxTop = arenaHeight - currentTargetSize;

    const randomLeft = Math.floor(Math.random() * maxLeft);
    const randomTop = Math.floor(Math.random() * maxTop);

    target.style.left = randomLeft + "px";
    target.style.top = randomTop + "px";

    target.addEventListener("click", handleTargetClick);

    arena.appendChild(target);
}

// Hàm xóa mục tiêu khỏi #arena
function removeTarget() {
    const existingTarget = arena.querySelector(".target");
    if (existingTarget) {
        existingTarget.remove();
    }
}

// Hàm tự động đổi vị trí mục tiêu mỗi 1 giây
function startAutoMoveTimer() {
    clearInterval(moveTargetTimer);
    moveTargetTimer = setInterval(() => {
        if (isPlaying) {
            spawnTarget();
        }
    }, 1000);
}

// Hàm xử lý khi click chuột trúng mục tiêu
function handleTargetClick(event) {
    event.stopPropagation();

    if (!isPlaying) return;

    score++;
    scoreDisplay.textContent = score;

    spawnTarget();
    startAutoMoveTimer();
}

// Hàm đếm ngược thời gian mỗi giây
function startCountdown() {
    countdownTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// Hàm kết thúc trò chơi khi hết giờ
function endGame() {
    isPlaying = false;

    clearInterval(countdownTimer);
    clearInterval(moveTargetTimer);

    removeTarget();

    finalScoreDisplay.textContent = score;
    gameOverScreen.classList.remove("hidden");

    startBtn.disabled = false;
    startBtn.textContent = "Bắt đầu trò chơi";
    timeInput.disabled = false;
}

// Hàm đổi màu nền ngẫu nhiên (RGB) cho khu vực #arena
function changeArenaBackground() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    const randomColor = `rgb(${red}, ${green}, ${blue})`;
    arena.style.backgroundColor = randomColor;
}

// Hàm hiển thị thông tin mã sinh viên bằng alert()
function showPlayerInfo() {
    alert("Mã sinh viên của người chơi: " + STUDENT_ID);
}

// Gắn các sự kiện click cho các nút chức năng
startBtn.addEventListener("click", startGame);
bgBtn.addEventListener("click", changeArenaBackground);
playerBtn.addEventListener("click", showPlayerInfo);

// Khởi tạo các nút chọn nhanh thời gian khi tải trang
setupPresetButtons();