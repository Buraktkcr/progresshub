
// HTML Elements
const totalFocusTime = document.querySelector("#total-focus-time");
const totalSessions = document.querySelector("#total-sessions");
const currentStreak = document.querySelector("#current-streak");
const totalCompletedGoals = document.querySelector("#total-completed-goals");

const activityPeriod = document.querySelector("#activity-period");
const activityChart = document.querySelector("#activity-chart");

const categoryContainer = document.querySelector(".category-container");
const sessionHistoryBody = document.querySelector("#session-history-body");


// Sample Session Data
const sessions = [
    {
        activity: "Learning JavaScript",
        category: "Programming",
        duration: 45,
        date: "2026-12-04"
    },
    {
        activity: "English Vocabulary",
        category: "Language",
        duration: 30,
        date: "2026-12-04"
    },
    {
        activity: "Reading a Book",
        category: "Reading",
        duration: 25,
        date: "2026-12-03"
    },
    {
        activity: "Guitar Practice",
        category: "Music",
        duration: 40,
        date: "2026-12-02"
    },
    {
        activity: "React Practice",
        category: "Programming",
        duration: 60,
        date: "2026-12-01"
    },
    {
        activity: "English Speaking",
        category: "Language",
        duration: 35,
        date: "2026-11-30"
    }
];

const completedGoalsCount = 3;


// Calculate Overall Statistics
function updateStatistics() {

    let totalMinutes = 0;

    sessions.forEach(function (session) {
        totalMinutes += session.duration;
    });

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    totalFocusTime.textContent = `${hours} hrs ${minutes} min`;

    totalSessions.textContent = sessions.length;

    totalCompletedGoals.textContent = completedGoalsCount;

    // Calculate Current Streak
    const activeDates = [...new Set(
        sessions.map(function (session) {
            return session.date;
        })
    )].sort().reverse();

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const latestDate = activeDates.length > 0
        ? new Date(activeDates[0] + "T00:00:00")
        : null;

    // A streak can start today or yesterday
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (
        latestDate &&
        latestDate.getTime() >= yesterday.getTime() &&
        latestDate.getTime() <= today.getTime()
    ) {
        let expectedDate = new Date(latestDate);

        activeDates.forEach(function (date) {
            const sessionDate = new Date(date + "T00:00:00");

            if (sessionDate.getTime() === expectedDate.getTime()) {
                streak++;
                expectedDate.setDate(expectedDate.getDate() - 1);
            }
        });
    }

    currentStreak.textContent = `${streak} Days`;
}


// Create Activity Chart
function createActivityChart(period) {

    activityChart.innerHTML = "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let labels = [];
    let durations = [];

    if (period === "week") {

        // Get the last 7 days
        for (let i = 6; i >= 0; i--) {

            const date = new Date(today);
            date.setDate(today.getDate() - i);

            const dateString = date.toISOString().split("T")[0];

            labels.push(date.toLocaleDateString("en-US", {
                weekday: "short"
            }));

            let dailyMinutes = 0;

            sessions.forEach(function (session) {
                if (session.date === dateString) {
                    dailyMinutes += session.duration;
                }
            });

            durations.push(dailyMinutes);
        }

    } else {

        // Get the current month's days
        const year = today.getFullYear();
        const month = today.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let day = 1; day <= daysInMonth; day++) {

            const date = new Date(year, month, day);
            const dateString = [
                year,
                String(month + 1).padStart(2, "0"),
                String(day).padStart(2, "0")
            ].join("-");

            labels.push(day);

            let dailyMinutes = 0;

            sessions.forEach(function (session) {
                if (session.date === dateString) {
                    dailyMinutes += session.duration;
                }
            });

            durations.push(dailyMinutes);
        }
    }

    const maxDuration = Math.max(...durations, 60);

    const chartBars = document.createElement("div");
    chartBars.classList.add("chart-bars");

    durations.forEach(function (duration, index) {

        const barContainer = document.createElement("div");
        barContainer.classList.add("chart-bar-container");

        const bar = document.createElement("div");
        bar.classList.add("chart-bar");

        const height = (duration / maxDuration) * 100;

        bar.style.height = `${Math.max(height, 2)}%`;
        bar.title = `${duration} minutes`;

        const label = document.createElement("span");
        label.textContent = labels[index];

        const value = document.createElement("small");
        value.textContent = duration > 0 ? `${duration}m` : "";

        barContainer.appendChild(value);
        barContainer.appendChild(bar);
        barContainer.appendChild(label);

        chartBars.appendChild(barContainer);
    });

    activityChart.appendChild(chartBars);
}


// Update Category Statistics
function updateCategoryStatistics() {

    const categories = {};

    sessions.forEach(function (session) {

        if (!categories[session.category]) {
            categories[session.category] = 0;
        }

        categories[session.category] += session.duration;
    });

    const totalMinutes = sessions.reduce(function (total, session) {
        return total + session.duration;
    }, 0);

    categoryContainer.innerHTML = "";

    Object.keys(categories).forEach(function (category) {

        const minutes = categories[category];
        const hours = (minutes / 60).toFixed(1);
        const percentage = totalMinutes > 0
            ? Math.round((minutes / totalMinutes) * 100)
            : 0;

        const card = document.createElement("article");
        card.classList.add("category-card");

        const heading = document.createElement("h3");
        heading.textContent = category;

        const info = document.createElement("div");
        info.classList.add("category-progress-info");

        const durationText = document.createElement("span");
        durationText.textContent = `${hours} Hours`;

        const percentageText = document.createElement("span");
        percentageText.textContent = `${percentage}%`;

        info.appendChild(durationText);
        info.appendChild(percentageText);

        const progress = document.createElement("div");
        progress.classList.add("progress");
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-valuenow", percentage);
        progress.setAttribute("aria-valuemin", "0");
        progress.setAttribute("aria-valuemax", "100");

        const progressBar = document.createElement("div");
        progressBar.classList.add("progress-bar");
        progressBar.style.width = `${percentage}%`;

        progress.appendChild(progressBar);

        card.appendChild(heading);
        card.appendChild(info);
        card.appendChild(progress);

        categoryContainer.appendChild(card);
    });
}


// Update Recent Sessions Table
function updateSessionHistory() {

    sessionHistoryBody.innerHTML = "";

    const recentSessions = [...sessions].sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
    });

    recentSessions.forEach(function (session) {

        const row = document.createElement("tr");

        const activityCell = document.createElement("td");
        activityCell.textContent = session.activity;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = session.category;

        const durationCell = document.createElement("td");
        durationCell.textContent = `${session.duration} min`;

        const dateCell = document.createElement("td");
        dateCell.textContent = new Date(
            session.date + "T00:00:00"
        ).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        row.appendChild(activityCell);
        row.appendChild(categoryCell);
        row.appendChild(durationCell);
        row.appendChild(dateCell);

        sessionHistoryBody.appendChild(row);
    });
}


// Change Chart Period
activityPeriod.addEventListener("change", function () {

    createActivityChart(activityPeriod.value);

});


// Initialize Progress Page
updateStatistics();
createActivityChart("week");
updateCategoryStatistics();
updateSessionHistory();
