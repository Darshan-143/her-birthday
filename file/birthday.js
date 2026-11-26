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

document.addEventListener("birthday:celebrate", launchConfetti);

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
        await startBirthdayMusic();
    } else {
        music.pause();
    }
});

document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest("#music-toggle") && music.paused) {
        startBirthdayMusic();
    }
}, { once: true });

music.addEventListener("playing", () => {
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pause birthday music");
    musicButton.title = "Pause birthday music";
    musicButton.querySelector(".control-label").textContent = "Playing";
    pageStatus.textContent = "Birthday music is playing.";
});

music.addEventListener("pause", () => {
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play birthday music");
    musicButton.title = "Play birthday music";
    musicButton.querySelector(".control-label").textContent = "Music";
    pageStatus.textContent = "Birthday music is paused.";
});

music.addEventListener("error", () => {
    pageStatus.textContent = "Birthday music could not be loaded. Please try again.";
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
    const label = isFullscreen ? "Exit full screen" : "Enter full screen";
    fullscreenButton.setAttribute("aria-label", label);
    fullscreenButton.title = label;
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

async function startBirthdayMusic() {
    try {
        await music.play();
    } catch (error) {
        pageStatus.textContent = "Music did not start. Tap the music button to try again.";
        console.error("Birthday music playback failed.", error);
    }
}
