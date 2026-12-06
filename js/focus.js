
// HTML elements
const timerDisplay = document.querySelector("#timer-display");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
const finishButton = document.querySelector("#finish-button");

const focusForm = document.querySelector("#focus-form");
const activityCategory = document.querySelector("#activity-category");
const activityName = document.querySelector("#activity-name");

const dailyFocusTime = document.querySelector("#daily-focus-time");
const completedSessions = document.querySelector("#completed-sessions");

const timerModes = document.querySelectorAll(".timer-mode");
const soundOptions = document.querySelectorAll(".sound-option");

// Timer settings
const modes = {
    pomodoro: 25 * 60,
    "deep-work": 50 * 60,
    free: 0
};

let selectedMode = "pomodoro";
let remainingTime = modes.pomodoro;
let elapsedTime = 0;
let sessionTime = 0;
let timerInterval = null;

let totalFocusSeconds = 0;
let completedSessionCount = 0;

// Display timer
function updateTimerDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Start timer
startButton.addEventListener("click", function () {

    if (timerInterval !== null) {
        return;
    }

    if (!activityCategory.value || activityName.value.trim() === "") {
        alert("Please select a category and enter an activity name.");
        return;
    }

    timerInterval = setInterval(function () {

        if (selectedMode === "free") {
            remainingTime++;
        } else {
            remainingTime--;
        }

        elapsedTime++;

        updateTimerDisplay();

        if (selectedMode !== "free" && remainingTime <= 0) {
            finishSession();
        }

    }, 1000);
});

// Pause timer
pauseButton.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

});

// Reset timer
resetButton.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

    elapsedTime = 0;
    remainingTime = modes[selectedMode];

    updateTimerDisplay();

});

// Finish session
finishButton.addEventListener("click", function () {
    finishSession();
});

// Complete session
function finishSession() {

    clearInterval(timerInterval);
    timerInterval = null;

    if (elapsedTime > 0) {

        totalFocusSeconds += elapsedTime;
        completedSessionCount++;

        dailyFocusTime.textContent =
            `${Math.floor(totalFocusSeconds / 60)} minutes`;

        completedSessions.textContent = completedSessionCount;

    }

    elapsedTime = 0;
    remainingTime = modes[selectedMode];

    updateTimerDisplay();

    alert("Focus session completed!");

}

// Change timer mode
timerModes.forEach(function (button) {

    button.addEventListener("click", function () {

        clearInterval(timerInterval);
        timerInterval = null;

        selectedMode = button.dataset.mode;

        remainingTime = modes[selectedMode];
        elapsedTime = 0;

        timerModes.forEach(function (modeButton) {
            modeButton.classList.remove("active");
        });

        button.classList.add("active");

        updateTimerDisplay();

    });

});

// Select ambient sound

const soundPlayer = document.querySelector("#sound-player");
const soundPlayerContainer = document.querySelector("#sound-player-container");

const soundVideos = {
    rain: "mPZkdNFkNps",
    forest: "FxAgAyZYXJ8",
    ocean: "bn9F19Hi1Lk"
};

soundOptions.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedSound = button.dataset.sound;

        soundOptions.forEach(function (soundButton) {
            soundButton.classList.remove("active");
        });

        button.classList.add("active");

        if (selectedSound === "none") {
            soundPlayer.src = "";
            soundPlayerContainer.classList.remove("active");
            return;
        }

        const videoId = soundVideos[selectedSound];

        soundPlayer.src =
            `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`;

        soundPlayerContainer.classList.add("active");

    });

});


// Initial timer display
updateTimerDisplay();
