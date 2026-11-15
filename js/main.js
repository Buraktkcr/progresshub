
const postForm = document.querySelector("#post-form");
const postContent = document.querySelector("#post-content");
const feedContainer = document.querySelector("#feed-container");

postForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const content = postContent.value.trim();

    if (content === "") {
        alert("Please write something before publishing!");
        return;
    }

    const newPost = document.createElement("article");

    newPost.classList.add("community-post");

    newPost.innerHTML = `
        <div class="post-header">
            <div class="post-user-info">
                <img src="../assets/images/gemini-avatar-svg.svg" alt="User Avatar">
                <div>
                    <h3>You</h3>
                    <span class="post-date">Just now</span>
                </div>
            </div>
            <span class="post-category">Personal Development</span>
        </div>

        <div class="post-body">
            <p></p>
        </div>

        <div class="post-actions">
            <button type="button" class="like-button">
                Like <span>0</span>
            </button>
            <button type="button" class="comment-button">
                Comment
            </button>
        </div>
    `;

    newPost.querySelector(".post-body p").textContent = content;

    feedContainer.prepend(newPost);

    postContent.value = "";
});
