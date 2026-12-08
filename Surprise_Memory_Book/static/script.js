
const image = document.getElementById("memory-photo");
const welcome = document.getElementById("welcome");
const letter = document.getElementById("letter");
const caption = document.getElementById("caption");
const counter = document.getElementById("counter");
const playButton = document.getElementById("play");

let index = -1;
let slideshow = false;
let timer = null;

const captions = [
    "SUNO NA! HMARI LADHAI KA EK END HAI LEKIN JO EK DUSRE KE LIYE PYAAR HAI SHAYAD USKA KOI END NHI The moments that we have spend with each other are the best moments. 🐭",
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

function showPhoto() {
    if (!photos.length) {
        counter.textContent = "No photographs found.";
        return;
    }

    index = (index + photos.length) % photos.length;

    welcome.classList.add("hidden");
    letter.classList.add("hidden");
    image.classList.remove("hidden");

    image.src = "/static/photos/" +
        encodeURIComponent(photos[index]);

    image.alt = "Memory " + (index + 1);

    caption.textContent = captions[index % captions.length];
    counter.textContent =
        `♡ Memory ${index + 1} of ${photos.length} ♡`;
}

function next() {
    if (!photos.length) return;
    index = index < 0 ? 0 : (index + 1) % photos.length;
    showPhoto();
}

function previous() {
    if (!photos.length) return;
    index = index < 0 ? photos.length - 1 :
        (index - 1 + photos.length) % photos.length;
    showPhoto();
}

function stopSlideshow() {
    slideshow = false;
    clearInterval(timer);
    timer = null;
    playButton.textContent = "▶ Play our memories";
}

function toggleSlideshow() {
    if (!photos.length) return;

    if (slideshow) {
        stopSlideshow();
        return;
    }

    slideshow = true;
    playButton.textContent = "Ⅱ Pause memories";

    if (index < 0) {
        index = 0;
        showPhoto();
    }

    timer = setInterval(() => {
        index = (index + 1) % photos.length;
        showPhoto();
    }, 4000);
}

function showLetter() {
    stopSlideshow();

    image.classList.add("hidden");
    welcome.classList.add("hidden");
    letter.classList.remove("hidden");

    letter.textContent = "💌\n\n" + finalMessage;

    caption.textContent =
        "A little letter, from my heart to my Chuhiya. ♡";

    counter.textContent =
        "THE END? Never. More memories coming soon... ✨";
}

document.getElementById("next").addEventListener("click", next);
document.getElementById("previous").addEventListener("click", previous);

playButton.addEventListener("click", toggleSlideshow);

document.getElementById("open-letter")
    .addEventListener("click", showLetter);

document.getElementById("fullscreen")
    .addEventListener("click", () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    });

document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") previous();

    if (event.code === "Space") {
        event.preventDefault();
        toggleSlideshow();
    }

    if (event.key === "Escape") {
        if (document.fullscreenElement) {
            document.exitFullscreen?.();
        }
    }
});

// Gentle floating heart decorations
setInterval(() => {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = ["♡", "✨", "💗", "🌷"][
        Math.floor(Math.random() * 4)
    ];

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = (70 + Math.random() * 25) + "vh";
    sparkle.style.fontSize = (14 + Math.random() * 12) + "px";

    document.getElementById("sparkles").appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 4000);
}, 900);
