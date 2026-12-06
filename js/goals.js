
// HTML elements
const goalForm = document.querySelector("#goal-form");
const goalTitle = document.querySelector("#goal-title");
const goalCategory = document.querySelector("#goal-category");
const goalTarget = document.querySelector("#goal-target");
const goalDeadline = document.querySelector("#goal-deadline");

const goalsContainer = document.querySelector("#goals-container");
const completedGoalsContainer = document.querySelector("#completed-goals-container");

const totalGoals = document.querySelector("#total-goals");
const activeGoals = document.querySelector("#active-goals");
const completedGoals = document.querySelector("#completed-goals");


// Update goal statistics
function updateGoalStatistics() {

    const activeCount = goalsContainer.querySelectorAll(".goal-card").length;
    const completedCount = completedGoalsContainer.querySelectorAll(".goal-card").length;

    totalGoals.textContent = activeCount + completedCount;
    activeGoals.textContent = activeCount;
    completedGoals.textContent = completedCount;

}


// Create goal card
function createGoalCard(title, category, target, deadline) {

    const goalCard = document.createElement("article");
    goalCard.classList.add("goal-card");

    // Goal header
    const cardHeader = document.createElement("div");
    cardHeader.classList.add("goal-card-header");

    const titleContainer = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = title;

    const categoryText = document.createElement("span");
    categoryText.classList.add("goal-category");
    categoryText.textContent = category;

    const status = document.createElement("span");
    status.classList.add("goal-status");
    status.textContent = "In Progress";

    titleContainer.appendChild(heading);
    titleContainer.appendChild(categoryText);

    cardHeader.appendChild(titleContainer);
    cardHeader.appendChild(status);

    // Goal progress information
    const progressInfo = document.createElement("div");
    progressInfo.classList.add("goal-progress-info");

    const progressLabel = document.createElement("span");
    progressLabel.textContent = "Progress";

    const progressValue = document.createElement("span");
    progressValue.textContent = `0 / ${target} Hours`;

    progressInfo.appendChild(progressLabel);
    progressInfo.appendChild(progressValue);

    // Progress bar
    const progress = document.createElement("div");
    progress.classList.add("progress");

    const progressBar = document.createElement("div");
    progressBar.classList.add("progress-bar");
    progressBar.style.width = "0%";

    progress.appendChild(progressBar);

    // Goal footer
    const cardFooter = document.createElement("div");
    cardFooter.classList.add("goal-card-footer");

    const deadlineText = document.createElement("span");
    deadlineText.textContent = `Deadline: ${deadline}`;

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.classList.add("complete-goal-button");
    completeButton.textContent = "Complete";

    cardFooter.appendChild(deadlineText);
    cardFooter.appendChild(completeButton);

    // Add all elements to the card
    goalCard.appendChild(cardHeader);
    goalCard.appendChild(progressInfo);
    goalCard.appendChild(progress);
    goalCard.appendChild(cardFooter);

    return goalCard;

}


// Create a new goal
goalForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = goalTitle.value.trim();
    const category = goalCategory.options[goalCategory.selectedIndex].text;
    const target = Number(goalTarget.value);
    const deadline = goalDeadline.value;

    if (title === "" || category === "" || target <= 0 || !deadline) {
        alert("Please fill in all fields correctly!");
        return;
    }

    const selectedDate = new Date(deadline + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Please select a future deadline!");
        return;
    }

    const formattedDeadline = selectedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const newGoal = createGoalCard(
        title,
        category,
        target,
        formattedDeadline
    );

    goalsContainer.appendChild(newGoal);

    updateGoalStatistics();

    goalForm.reset();

    alert("Your goal has been created successfully!");

});


// Complete a goal using Event Delegation
goalsContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("complete-goal-button")) {

        const goalCard = event.target.closest(".goal-card");

        if (goalCard) {

            const status = goalCard.querySelector(".goal-status");

            if (status) {
                status.textContent = "Completed";
            }

            const button = goalCard.querySelector(".complete-goal-button");
            button.remove();

            const emptyMessage = completedGoalsContainer.querySelector(".empty-goals-message");

            if (emptyMessage) {
                emptyMessage.remove();
            }

            goalsContainer.removeChild(goalCard);
            completedGoalsContainer.appendChild(goalCard);

            updateGoalStatistics();

            alert("Goal completed successfully!");

        }

    }

});


// Initial statistics
updateGoalStatistics();
