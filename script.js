const hamburger = document.getElementById("hamburgerbtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closebtn = document.getElementById("closebtn");

hamburger.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
});

closebtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});

const navheart = document.getElementById("navheart");
const heartcount = document.getElementById("heartcount");
let count = 0;

const favIcons = document.querySelectorAll(".addtofav");
const heartList = document.querySelector(".heartbar-list");

const heartbar = document.querySelector(".heartbar");
const underlay = document.getElementById("underlay");
const heartClose = document.getElementById("heartclose");

// Show heartbar
navheart.addEventListener("click", () => {
    heartbar.classList.add("active");
    underlay.classList.add("active");
});

// Close heartbar
heartClose.addEventListener("click", () => {
    heartbar.classList.remove("active");
    underlay.classList.remove("active");
});

underlay.addEventListener("click", () => {
    heartbar.classList.remove("active");
    underlay.classList.remove("active");
});

// Favorite card logic
let favorites = [];

favIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        const card = icon.closest(".card");
        const cardData = {
            id: card.dataset.id,
            title: card.querySelector("h1").innerText,
            img: card.querySelector(".card-img").src
        };

        // Toggle favorite
        if (favorites.some(item => item.id === cardData.id)) {
            favorites = favorites.filter(item => item.id !== cardData.id);
            icon.classList.remove("favorited");
            count--;
        } else {
            favorites.push(cardData);
            icon.classList.add("favorited");
            count++;
        }

        updateHeartUI();
    });
});

// Render favorites in heartbar
function renderFavorites() {
    heartList.innerHTML = "";
    if (favorites.length === 0) {
        heartList.innerHTML = `<p style="color:white; text-align:center;">No favorites added</p>`;
        return;
    }

    favorites.forEach(item => {
        const favDiv = document.createElement("div");
        favDiv.classList.add("fav-item");
        favDiv.innerHTML = `
            <p class="fav-title">${item.title}</p>
        `;
        heartList.appendChild(favDiv);
    });
}

// Update heart count and favorites list
function updateHeartUI() {
    heartcount.textContent = count;
    renderFavorites();
}

// Clear all favorites
function clearAllFavorites() {
    favorites = [];
    count = 0;
    favIcons.forEach(icon => icon.classList.remove("favorited"));
    updateHeartUI();
}

// Add a Clear All button dynamically
const bottomArea = document.querySelector(".bottom-area");
const clearBtn = document.createElement("button");
clearBtn.textContent = "Clear All";
clearBtn.classList.add("btn");
clearBtn.addEventListener("click", clearAllFavorites);
bottomArea.appendChild(clearBtn);

// CATEGORY BUTTONS
const categorybuttons = document.querySelectorAll(".name p");
const cards = document.querySelectorAll(".card");

categorybuttons.forEach(btn => {
    btn.addEventListener("click", () => {
        categorybuttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const category = btn.textContent.toLowerCase();

        cards.forEach(card => {
            const cardcategory = card.dataset.category;
            if (category === "all") {
                card.style.display = "block";
            } else if (category.includes("wild") && cardcategory === "wild") {
                card.style.display = "block";
            } else if (category.includes("pet") && cardcategory === "pet") {
                card.style.display = "block";
            } else if (category.includes("bird") && cardcategory === "bird") {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// SEARCH INPUT
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    cards.forEach(card => {
        const category = card.dataset.category.toLowerCase();

        if (
            (query.includes("wild") && category === "wild") ||
            (query.includes("pet") && category === "pet") ||
            (query.includes("bird") && category === "bird") ||
            query === ""
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
