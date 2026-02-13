const correctPassword = "LOVE";
const unlockBtn = document.getElementById("unlock-btn");
const passwordInput = document.getElementById("password-input");
const errorMessage = document.getElementById("error-message");

let currentPage = 1;

unlockBtn.addEventListener("click", () => {
    if (passwordInput.value === correctPassword) {
        document.getElementById("password-page").classList.remove("active");
        document.getElementById("page1").classList.add("active");
    } else {
        errorMessage.innerText = "Wrong password love 😝";
    }
});

function nextPage() {
    document.getElementById("page" + currentPage).classList.remove("active");
    currentPage++;
    const next = document.getElementById("page" + currentPage);
    if (next) {
        next.classList.add("active");
    }
}

/* Floating hearts */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 400);

/* Auto image switch on Page 4 */
let toggle = true;

setInterval(() => {
    const img = document.getElementById("changing-image");
    if (img) {
        img.src = toggle ? "assets/fourth.png" : "assets/third.jpeg";
        toggle = !toggle;
    }
}, 1500);
