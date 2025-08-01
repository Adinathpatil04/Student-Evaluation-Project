const stars = document.querySelectorAll(".stars span");
let selectedRating = 0;

stars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = star.getAttribute("data-value");
        stars.forEach(s => s.classList.remove("active"));
        star.classList.add("active");
        for (let i = 0; i < selectedRating; i++) {
            stars[i].classList.add("active");
        }
    });
});

document.getElementById("submitBtn").addEventListener("click", () => {
    const feedback = document.getElementById("feedback").value.trim();

    if (selectedRating === 0 || feedback === "") {
        alert("Please provide both a rating and feedback!");
        return;
    }

    // Store feedback locally (for demo purposes)
    const feedbackContainer = document.getElementById("feedbackContainer");
    const li = document.createElement("li");
    li.innerHTML = `<strong>Rating:</strong> ${selectedRating} ⭐ - ${feedback}`;
    feedbackContainer.appendChild(li);

    // Reset form
    selectedRating = 0;
    stars.forEach(s => s.classList.remove("active"));
    document.getElementById("feedback").value = "";
});
