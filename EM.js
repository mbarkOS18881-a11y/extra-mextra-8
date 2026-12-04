const btn = document.getElementById("toggleBtn");
const panel = document.getElementById("sidePanel");
const postersRow = document.querySelector(".posters-row");
const stuckCard = document.getElementById("stuckCard");
const stuckDetails = document.getElementById("stuckDetails");
const ep1Btn = document.getElementById("ep1Btn");
const episode1Reader = document.getElementById("episode1Reader");
const originalsView = document.getElementById("originalsView");
const shortsView = document.getElementById("shortsView");

btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    panel.classList.toggle("open");
});

document.querySelectorAll(".nav-btn").forEach((navBtn) => {
    navBtn.addEventListener("click", () => {
        const btnName = navBtn.textContent.trim().toLowerCase();
        panel.classList.remove("open");
        btn.classList.remove("active");

        if (btnName === "home") {
            postersRow.classList.remove("hidden");
            stuckDetails.classList.remove("active");
            episode1Reader.classList.remove("active");
            originalsView.classList.remove("active");
            shortsView.classList.remove("active");
            window.scrollTo(0, 0);
            return;
        }

        if (btnName === "original") {
            postersRow.classList.add("hidden");
            stuckDetails.classList.remove("active");
            episode1Reader.classList.remove("active");
            shortsView.classList.remove("active");
            originalsView.classList.add("active");
            return;
        }

        if (btnName === "shorts") {
            postersRow.classList.add("hidden");
            stuckDetails.classList.remove("active");
            episode1Reader.classList.remove("active");
            originalsView.classList.remove("active");
            shortsView.classList.add("active");
        }
    });
});

document.querySelectorAll(".movie-card").forEach((card) => {
    card.addEventListener("click", () => {
        postersRow.classList.add("hidden");
        originalsView.classList.remove("active");
        shortsView.classList.remove("active");
        if (card === stuckCard) {
            stuckDetails.classList.add("active");
        }
    });
});

ep1Btn.addEventListener("click", async () => {
    postersRow.classList.add("hidden");
    stuckDetails.classList.remove("active");
    originalsView.classList.remove("active");
    shortsView.classList.remove("active");
    episode1Reader.classList.add("active");
    episode1Reader.textContent = "Loading episode 1 content...";
    try {
        const response = await fetch("stuckonislandepisod1.txt");
        if (!response.ok) throw new Error("sorry somthing wrong");
        const text = await response.text();
        episode1Reader.textContent = text;
    } catch (error) {
        episode1Reader.textContent = "sorry somthing wrong";
    }
});

document.querySelectorAll(".movie-card img").forEach((img) => {
    img.addEventListener("error", function () {
        if (this.dataset.fallback && !this.dataset.tried) {
            this.dataset.tried = "true";
            this.src = this.dataset.fallback;
        }
    });
});