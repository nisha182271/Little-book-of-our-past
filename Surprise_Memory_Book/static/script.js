
const image = document.getElementById("memory-photo");
const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const caption = document.getElementById("caption");
const counter = document.getElementById("counter");

const playButton = document.getElementById("play");

let index = -1;
let slideshowTimer = null;
let slideshowRunning = false;

const captions = [
    "SUNO NA! HMARI LADHAI KA EK END HAI  LEKIN JO EK DUSRE KE LIYE PYAAR HAI SHAYAD USKA KOI END NHI The moments that we have spend with each other are the best moments. 🐭",
    "A little laughter, a lot of love. ♡",
    "Proof that the simplest days become special.",
    "Some memories deserve to be kept forever. ✨",
    "Keep smiling, my favourite troublemaker!",
    "More adventures and silly memories, please. 🌷"
];

const finalMessage = `there is a very special place in my heart for you chuhiya  🐭💗

You are a little bit of madness, a whole lot of happiness,
and one of those people who make ordinary days special.

Thank you for every laugh, every silly moment,
and every memory that makes me smile.

Stay the same adorable Chuhiya.
Here's to countless more memories together. 🌷

Lots of love, always. ♡`;

function displayMemory() {
    if (!photos.length) {
        counter.textContent = "No photos found.";
        return;
    }

    index = (index + photos.length) % photos.length;

    welcome.classList.add("hidden");
    letter.classList.add("hidden");
    image.classList.remove("hidden");

    image.src = `/static/photos/${encodeURIComponent(photos[index])}`;
    caption.textContent = captions[index] || "";
    counter.textContent = `♡ Memory ${index + 1} of ${photos.length} ♡`;
}

function nextMemory() {
    if (!photos.length) return;

    index = index < 0 ? 0 : index + 1;
    displayMemory();
}

function previousMemory() {
    if (!photos.length) return;

    index = index < 0 ? photos.length - 1 : index - 1;
    displayMemory();
}

function stopSlideshow() {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    slideshowRunning = false;
    playButton.textContent = "▶ Play our memories";
}

function toggleSlideshow() {
    if (!photos.length) return;

    if (slideshowRunning) {
        stopSlideshow();
        return;
    }

    slideshowRunning = true;
    playButton.textContent = "❚❚ Pause memories";

    if (index < 0) {
        index = 0;
    }

    displayMemory();

    slideshowTimer = setInterval(() => {
        index++;
        displayMemory();
    }, 4000);
}

function openLetter() {
    stopSlideshow();

    welcome.classList.add("hidden");
    image.classList.add("hidden");
    letter.classList.remove("hidden");

    letter.textContent = finalMessage;
    caption.textContent = "A little message from my heart to you. ♡";
    counter.textContent = "💌 A special letter for Chuhiya";
}

document.getElementById("play").addEventListener("click", toggleSlideshow);
document.getElementById("next").addEventListener("click", nextMemory);
document.getElementById("previous").addEventListener("click", previousMemory);
document.getElementById("open-letter").addEventListener("click", openLetter);

document.getElementById("fullscreen").addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error("Fullscreen is not available:", error);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.code === "ArrowRight") {
        nextMemory();
    } else if (event.code === "ArrowLeft") {
        previousMemory();
    } else if (event.code === "Space") {
        event.preventDefault();
        toggleSlideshow();
    }
});

if (!photos.length) {
    counter.textContent = "No photos found. Please check the photos folder.";
}
