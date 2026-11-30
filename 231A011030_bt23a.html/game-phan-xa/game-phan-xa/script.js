// Lấy các phần tử HTML cần thao tác
const arena = document.getElementById('arena');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const gameOverScreen = document.getElementById('game-over-screen');
const finalScoreDisplay = document.getElementById('final-score');

// Khai báo các biến trạng thái của trò chơi
let score = 0;               // Điểm số hiện tại
let timeLeft = 30;           // Thời gian đếm ngược (30 giây)
let isPlaying = false;       // Trạng thái đang chơi hay đã dừng
let countdownTimer = null;   // Biến lưu bộ đếm thời gian 30s
let moveTargetTimer = null;  // Biến lưu bộ đếm tự động đổi vị trí mỗi 1s

// Kích thước của hình tròn mục tiêu (khớp với width/height trong CSS)
const TARGET_SIZE = 45;

// ==========================================
// CHỨC NĂNG 1: BẮT ĐẦU TRÒ CHƠI
// ==========================================
function startGame() {
    // Đặt lại các thông số ban đầu
    score = 0;
    timeLeft = 30;
    isPlaying = true;

    // Cập nhật giao diện ban đầu
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    gameOverScreen.classList.add('hidden'); // Ẩn thông báo kết thúc
    startBtn.disabled = true;               // Khóa nút bắt đầu khi đang chơi
    startBtn.textContent = 'Đang chơi...';

    // Xóa các bộ đếm cũ nếu có để tránh chạy chồng chéo
    clearInterval(countdownTimer);
    clearInterval(moveTargetTimer);

    // Sinh mục tiêu đầu tiên và bắt đầu chu kỳ tự di chuyển mỗi 1 giây
    spawnTarget();
    startAutoMoveTimer();

    // Bắt đầu đếm ngược thời gian 30 giây
    startCountdown();
}

// ==========================================
// CHỨC NĂNG 2: SINH MỤC TIÊU NGẪU NHIÊN
// ==========================================
function spawnTarget() {
    // Nếu game đã kết thúc thì không tạo mục tiêu mới
    if (!isPlaying) return;

    // Xóa mục tiêu cũ trước khi tạo mục tiêu mới
    removeTarget();

    // Tạo thẻ div làm hình tròn mục tiêu
    const target = document.createElement('div');
    target.classList.add('target');

    // Lấy kích thước thực tế bên trong khung #arena (trừ đi viền)
    const arenaWidth = arena.clientWidth;
    const arenaHeight = arena.clientHeight;
    const currentTargetSize = window.innerWidth <= 650 ? 40 : TARGET_SIZE;

    // Tính tọa độ tối đa để mục tiêu không bị tràn ra ngoài khung #arena
    const maxLeft = arenaWidth - currentTargetSize;
    const maxTop = arenaHeight - currentTargetSize;

    // Sinh tọa độ ngẫu nhiên từ 0 đến maxLeft / maxTop
    const randomLeft = Math.floor(Math.random() * maxLeft);
    const randomTop = Math.floor(Math.random() * maxTop);

    // Gán vị trí cho mục tiêu
    target.style.left = randomLeft + 'px';
    target.style.top = randomTop + 'px';

    // Gắn sự kiện click chuột trúng mục tiêu (Chức năng 3)
    target.addEventListener('click', handleTargetClick);

    // Đưa mục tiêu vào bên trong khu vực #arena
    arena.appendChild(target);
}

// Hàm phụ trợ: Xóa mục tiêu khỏi #arena
function removeTarget() {
    const existingTarget = arena.querySelector('.target');
    if (existingTarget) {
        existingTarget.remove();
    }
}

// Hàm phụ trợ: Tự động đổi vị trí mục tiêu sau mỗi 1 giây (1000ms)
function startAutoMoveTimer() {
    clearInterval(moveTargetTimer);
    moveTargetTimer = setInterval(() => {
        if (isPlaying) {
            spawnTarget();
        }
    }, 1000);
}

// ==========================================
// CHỨC NĂNG 3: TÍNH ĐIỂM KHI CLICK TRÚNG
// ==========================================
function handleTargetClick(event) {
    // Ngăn sự kiện click lan ra khung #arena bên ngoài
    event.stopPropagation();

    // Nếu game đã kết thúc thì khóa thao tác click
    if (!isPlaying) return;

    // Tăng điểm số thêm 1 và cập nhật ngay lên giao diện
    score++;
    scoreDisplay.textContent = score;

    // Lập tức di chuyển mục tiêu sang vị trí ngẫu nhiên mới
    spawnTarget();

    // Đặt lại bộ đếm 1 giây để mục tiêu mới có đủ 1 giây hiển thị
    startAutoMoveTimer();
}

// Nếu click vào vùng trống trong #arena thì không cộng điểm
arena.addEventListener('click', () => {
    if (!isPlaying) return;
    // Không làm gì cả (không cộng điểm)
});

// ==========================================
// CHỨC NĂNG 4: ĐẾM NGƯỢC THỜI GIAN & KẾT THÚC
// ==========================================
function startCountdown() {
    countdownTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        // Khi thời gian giảm về 0 giây
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    // Khóa trạng thái chơi và thao tác click
    isPlaying = false;

    // Dừng toàn bộ bộ đếm thời gian
    clearInterval(countdownTimer);
    clearInterval(moveTargetTimer);

    // Xóa mục tiêu khỏi khu vực chơi
    removeTarget();

    // Hiển thị thông báo kết thúc và tổng điểm đạt được
    finalScoreDisplay.textContent = score;
    gameOverScreen.classList.remove('hidden');

    // Mở lại nút để người chơi có thể chơi ván mới
    startBtn.disabled = false;
    startBtn.textContent = 'Chơi lại';
}

// Gán sự kiện click cho nút "Bắt đầu trò chơi"
startBtn.addEventListener('click', startGame);