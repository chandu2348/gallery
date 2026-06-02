function login() {
    const loginPage = document.getElementById("loginPage");
    const galleryPage = document.getElementById("galleryPage");

    // smooth transition effect
    loginPage.style.opacity = "0";

    setTimeout(() => {
        loginPage.style.display = "none";
        galleryPage.style.display = "block";
        loginPage.style.opacity = "1";
    }, 300);
}

function logout() {
    const modal = document.getElementById("modal");

    // close modal first
    if (modal) {
        modal.style.display = "none";
    }

    // hide gallery
    document.getElementById("galleryPage").style.display = "none";

    // show login
    const loginPage = document.getElementById("loginPage");
    loginPage.style.display = "flex";

    // 🔥 reset inputs (important)
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// Modal elements
const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");

// Open modal on card click
if (cards.length && modal && modalImg) {
    cards.forEach(card => {
        card.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = card.querySelector("img").src;
        });
    });
}

// Close modal function
function closeModal() {
    if (modal) {
        modal.style.display = "none";
    }
}

// Optional: ESC key to close modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal) {
        modal.style.display = "none";
    }
});