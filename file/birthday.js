"use strict";

const letter = document.getElementById("birthday-letter");
const openLetterButton = document.getElementById("letter-open");
const closeLetterButton = document.getElementById("letter-close");
const music = document.getElementById("birthday-music");
const musicButton = document.getElementById("music-toggle");
const fullscreenButton = document.getElementById("fullscreen-toggle");
const pageStatus = document.getElementById("page-status");
const confettiLayer = document.getElementById("confetti-layer");
let confettiTimeout;

openLetterButton.addEventListener("click", () => {
    letter.showModal();
    launchConfetti();
});

closeLetterButton.addEventListener("click", () => letter.close());

document.getElementById("wish-button").addEventListener("click", sendBirthdayWish);
document.getElementById("wish-button-bottom").addEventListener("click", sendBirthdayWish);

letter.addEventListener("click", (event) => {
    if (event.target === letter) {
        letter.close();
    }
});

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.setAttribute("aria-pressed", "true");
            musicButton.setAttribute("aria-label", "Pause birthday music");
            pageStatus.textContent = "Birthday music is playing.";
        } catch {
            pageStatus.textContent = "Music could not be played. Please try again.";
        }
    } else {
        music.pause();
    }
});

music.addEventListener("pause", () => {
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play birthday music");
    pageStatus.textContent = "Birthday music is paused.";
});

fullscreenButton.addEventListener("click", async () => {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
        } else {
            pageStatus.textContent = "Full screen is not available in this browser.";
        }
    } catch {
        pageStatus.textContent = "Full screen could not be opened. Please check your browser settings.";
    }
});

document.addEventListener("fullscreenchange", () => {
    const isFullscreen = Boolean(document.fullscreenElement);
    fullscreenButton.setAttribute("aria-label", isFullscreen ? "Exit full screen" : "Enter full screen");
    fullscreenButton.querySelector(".button-label").textContent = isFullscreen ? "Exit full screen" : "Full screen";
    pageStatus.textContent = isFullscreen ? "Full screen enabled." : "Full screen closed.";
});

function launchConfetti() {
    const symbols = ["♥", "✦", "✧", "♡", "★"];
    const colors = ["#ff9fca", "#ffd1e5", "#f7c978", "#d9a8ff", "#ffffff", "#ff739f"];
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < 90; index += 1) {
        const piece = document.createElement("span");
        piece.className = "confetti";
        piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        piece.style.setProperty("--left", `${Math.random() * 100}%`);
        piece.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
        piece.style.setProperty("--size", `${10 + Math.random() * 15}px`);
        piece.style.setProperty("--duration", `${2.5 + Math.random() * 2.5}s`);
        piece.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
        piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
        fragment.appendChild(piece);
    }

    confettiLayer.replaceChildren(fragment);
    window.clearTimeout(confettiTimeout);
    confettiTimeout = window.setTimeout(() => confettiLayer.replaceChildren(), 5500);
}

function sendBirthdayWish() {
    launchConfetti();
    pageStatus.textContent = "A little birthday magic, sent with love.";
}
