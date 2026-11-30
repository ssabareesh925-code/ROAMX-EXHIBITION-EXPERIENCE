
/* =========================================================
   ROAMX EXHIBITION EXPERIENCE
   NSITE 2K26
   INTERACTIVE PRESENTATION ENGINE
   ========================================================= */

"use strict";

/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const screens = [
    document.getElementById("developerScreen"),
    document.getElementById("visionScreen"),
    document.getElementById("featuresScreen"),
    document.getElementById("exploreScreen"),
    document.getElementById("thankyouScreen")
];

const waitingScreen = document.getElementById("waitingScreen");

const startButton = document.getElementById("startPresentation");
const backButton = document.getElementById("backBtn");
const nextButton = document.getElementById("nextBtn");
const waitingButton = document.getElementById("waitingBtn");
const fullscreenButton = document.getElementById("fullscreenBtn");

const controls = document.getElementById("presentationControls");
const currentSlideDisplay = document.getElementById("currentSlide");
const particlesContainer = document.getElementById("particles");
const systemStatus = document.getElementById("systemStatus");


/* =========================================================
   PRESENTATION STATE
   ========================================================= */

let currentSlide = -1;
let presentationActive = false;

const totalSlides = screens.length;

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* =========================================================
   PARTICLE GENERATOR
   ========================================================= */

function createParticles() {

    if (!particlesContainer) return;

    const particleCount = window.innerWidth < 600 ? 18 : 45;

    particlesContainer.innerHTML = "";

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        const position = Math.random() * 100;
        const duration = 9 + Math.random() * 15;
        const delay = Math.random() * 15;
        const size = 1 + Math.random() * 3;

        particle.style.left = `${position}%`;
        particle.style.bottom = `${Math.random() * -30}%`;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.setProperty(
            "--duration",
            `${duration}s`
        );

        particle.style.setProperty(
            "--delay",
            `${delay}s`
        );

        particlesContainer.appendChild(particle);

    }

}


/* =========================================================
   SCREEN MANAGEMENT
   ========================================================= */

function hideAllScreens() {

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active");
        screen.classList.remove("leaving");

    });

}


function showWaitingScreen() {

    hideAllScreens();

    waitingScreen.classList.add("active");

    currentSlide = -1;
    presentationActive = false;

    controls.classList.remove("visible");

    updateSystemStatus("EXHIBITION MODE ACTIVE");

    updateSlideCounter();

}


function showSlide(index) {

    if (index < 0 || index >= totalSlides) {
        return;
    }

    hideAllScreens();

    currentSlide = index;
    presentationActive = true;

    screens[index].classList.add("active");

    controls.classList.add("visible");

    updateSlideCounter();

    updateNavigationButtons();

    updateSystemStatus(
        `PRESENTATION ACTIVE · SECTION ${String(index + 1).padStart(2, "0")}`
    );

}


/* =========================================================
   PRESENTATION NAVIGATION
   ========================================================= */

function startPresentation() {

    if (presentationActive) return;

    showSlide(0);

}


function nextSlide() {

    if (!presentationActive) return;

    if (currentSlide < totalSlides - 1) {

        showSlide(currentSlide + 1);

    }

}


function previousSlide() {

    if (!presentationActive) return;

    if (currentSlide > 0) {

        showSlide(currentSlide - 1);

    }

}


/* =========================================================
   RETURN TO WAITING MODE
   ========================================================= */

function returnToWaiting() {

    showWaitingScreen();

}


/* =========================================================
   NAVIGATION BUTTON STATES
   ========================================================= */

function updateNavigationButtons() {

    backButton.disabled = currentSlide <= 0;

    nextButton.disabled = currentSlide >= totalSlides - 1;

    if (currentSlide === totalSlides - 1) {

        nextButton.textContent = "FINISHED";

    } else {

        nextButton.textContent = "NEXT →";

    }

}


/* =========================================================
   SLIDE COUNTER
   ========================================================= */

function updateSlideCounter() {

    if (currentSlide === -1) {

        currentSlideDisplay.textContent = "00";

    } else {

        currentSlideDisplay.textContent =
            String(currentSlide + 1).padStart(2, "0");

    }

}


/* =========================================================
   SYSTEM STATUS
   ========================================================= */

function updateSystemStatus(message) {

    if (!systemStatus) return;

    const dot = systemStatus.querySelector(".status-dot");

    systemStatus.innerHTML = "";

    if (dot) {

        systemStatus.appendChild(dot);

    } else {

        const newDot = document.createElement("span");

        newDot.className = "status-dot";

        systemStatus.appendChild(newDot);

    }

    systemStatus.appendChild(
        document.createTextNode(message)
    );

}


/* =========================================================
   FULLSCREEN MODE
   ========================================================= */

async function toggleFullscreen() {

    try {

        if (!document.fullscreenElement) {

            await document.documentElement.requestFullscreen();

            fullscreenButton.textContent = "⛶";

        } else {

            await document.exitFullscreen();

            fullscreenButton.textContent = "⛶";

        }

    } catch (error) {

        console.warn(
            "Fullscreen could not be activated:",
            error
        );

    }

}


/* =========================================================
   FULLSCREEN STATE LISTENER
   ========================================================= */

document.addEventListener("fullscreenchange", () => {

    fullscreenButton.textContent =
        document.fullscreenElement ? "⛶" : "⛶";

});


/* =========================================================
   EVENT LISTENERS
   ========================================================= */

startButton.addEventListener(
    "click",
    startPresentation
);


nextButton.addEventListener(
    "click",
    nextSlide
);


backButton.addEventListener(
    "click",
    previousSlide
);


waitingButton.addEventListener(
    "click",
    returnToWaiting
);


fullscreenButton.addEventListener(
    "click",
    toggleFullscreen
);


/* =========================================================
   KEYBOARD CONTROLS
   ========================================================= */

document.addEventListener("keydown", event => {

    if (event.target.closest("input, textarea, select")) {
        return;
    }

    if (event.key === "ArrowRight") {

        if (presentationActive) {
            nextSlide();
        }

    }

    if (event.key === "ArrowLeft") {

        if (presentationActive) {
            previousSlide();
        }

    }

    if (event.key === "Escape") {

        if (presentationActive && !document.fullscreenElement) {

            returnToWaiting();

        }

    }

    if (event.key.toLowerCase() === "f") {

        toggleFullscreen();

    }

});


/* =========================================================
   PREVENT UNINTENDED BROWSER NAVIGATION
   ========================================================= */

document.addEventListener("keydown", event => {

    if (
        event.altKey &&
        ["ArrowLeft", "ArrowRight"].includes(event.key)
    ) {

        event.preventDefault();

    }

});


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeExhibition() {

    createParticles();

    showWaitingScreen();

    console.log(
        "%c ROAMX EXHIBITION EXPERIENCE ",
        "background:#0c4029;color:#9affc5;font-size:16px;font-weight:bold;padding:10px;"
    );

    console.log(
        "NSITE 2K26 | Designed & Developed by Sabarish P"
    );

    console.log(
        "System ready. Waiting for presentation command."
    );

}


/* =========================================================
   RESPONSIVE PARTICLE REGENERATION
   ========================================================= */

let resizeTimeout;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {

        createParticles();

    }, 250);

});


/* =========================================================
   START SYSTEM
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeExhibition();

});
