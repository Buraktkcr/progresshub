
const postForm = document.querySelector("#post-form");
const postContent = document.querySelector("#post-content");
const feedContainer = document.querySelector("#feed-container");
const characterCount = document.querySelector("#character-count");
const postCategory = document.querySelector("#post-category");
const postDuration = document.querySelector("#post-duration");
const postActivity = document.querySelector("#post-activity");


// EventListener(olayları dinleme ve değişiklik yapm kısmı)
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
            <span class="post-category">${postCategory.value}</span>
        </div>

        <div class="post-body">
            <p></p>
        </div>
         <div class="post-activity">
            <span>${postActivity.value}</span>
            <strong>${postDuration.value} minutes </strong>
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

postContent.addEventListener("input", function () {
    characterCount.textContent = `${postContent.value.length} / 500 characters`;
});


//Event Delegation (Tek Dinleyici ile Yönetme)
feedContainer.addEventListener("click", function (event) {
    const clickedElement = event.target;
    const post = clickedElement.closest(".community-post");

    if (!post) {
        return;
    }

    if (event.target.closest(".like-button")) {
        const likeButton = post.querySelector(".like-button");
        const likeCount = likeButton.querySelector("span");
        let count = Number(likeCount.textContent);
        if (!likeButton.classList.contains("liked")) {
            count++;
            likeButton.classList.add("liked");
        } else {
            count--;
            likeButton.classList.remove("liked");
        }
        likeCount.textContent = count;
        console.log(count);
    }


    if (clickedElement.closest(".comment-button")) {

        let commentsSection = post.querySelector(".comments-section");

        if (!commentsSection) {

            commentsSection = document.createElement("div");
            commentsSection.classList.add("comments-section");
            commentsSection.classList.add("active");

            const commentForm = document.createElement("form");
            commentForm.classList.add("comment-form");

            const commentInput = document.createElement("textarea");
            commentInput.classList.add("comment-input");
            commentInput.placeholder = "Write a comment...";
            commentInput.required = true;

            const publishButton = document.createElement("button");
            publishButton.type = "submit";
            publishButton.textContent = "Publish Comment";
            publishButton.classList.add("publish-comment-button");

            commentForm.appendChild(commentInput);
            commentForm.appendChild(publishButton);

            commentsSection.appendChild(commentForm);
            post.appendChild(commentsSection);

        } else {
            commentsSection.classList.toggle("active");
        }
    }

})

feedContainer.addEventListener("submit", function (event) {

    if (event.target.classList.contains("comment-form")) {

        event.preventDefault();

        const commentInput = event.target.querySelector(".comment-input");
        const commentText = commentInput.value.trim();

        if (commentText === "") {
            alert("Please write a comment!");
            return;
        }

        const commentsSection = event.target.closest(".comments-section");

        const newComment = document.createElement("p");

        newComment.textContent = commentText;
        newComment.classList.add("comment-text");

        commentsSection.appendChild(newComment);

        commentInput.value = "";
    }

});


