
/* ============================================================
   ROAMX GOLD PREMIUM EXHIBITION EXPERIENCE
   NSITE 2K26
   INTERACTIVE PRESENTATION ENGINE
   Designed & Developed by Sabarish P
   ============================================================ */

"use strict";


/* ============================================================
   DOM ELEMENTS
   ============================================================ */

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

const totalSlides = screens.length;


/* ============================================================
   PRESENTATION STATE
   ============================================================ */

let currentSlide = -1;
let presentationActive = false;
let resizeTimeout = null;

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ============================================================
   GOLD PARTICLE ENGINE
   ============================================================ */

function createParticles() {

    if (!particlesContainer) return;

    particlesContainer.innerHTML = "";

    if (prefersReducedMotion) return;

    const particleCount = window.innerWidth < 600 ? 18 : 45;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        const position = Math.random() * 100;
        const duration = 10 + Math.random() * 18;
        const delay = Math.random() * 18;
        const size = 1 + Math.random() * 2.5;

        particle.style.left = `${position}%`;
        particle.style.bottom = `${Math.random() * -100}%`;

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


/* ============================================================
   SYSTEM STATUS
   ============================================================ */

function updateSystemStatus(message) {

    if (!systemStatus) return;

    const dot = systemStatus.querySelector(".status-dot");

    systemStatus.textContent = "";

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


/* ============================================================
   SCREEN MANAGEMENT
   ============================================================ */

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

    updateNavigationButtons();
}


function showSlide(index) {

    if (index < 0 || index >= totalSlides) return;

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


/* ============================================================
   PRESENTATION NAVIGATION
   ============================================================ */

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


/* ============================================================
   RETURN TO WAITING MODE
   ============================================================ */

function returnToWaiting() {

    showWaitingScreen();

}


/* ============================================================
   NAVIGATION BUTTON STATES
   ============================================================ */

function updateNavigationButtons() {

    if (!backButton || !nextButton) return;

    backButton.disabled = currentSlide <= 0;

    nextButton.disabled = currentSlide >= totalSlides - 1;

    nextButton.textContent =
        currentSlide === totalSlides - 1
            ? "FINISHED"
            : "NEXT →";
}


/* ============================================================
   SLIDE COUNTER
   ============================================================ */

function updateSlideCounter() {

    if (!currentSlideDisplay) return;

    currentSlideDisplay.textContent =
        currentSlide === -1
            ? "00"
            : String(currentSlide + 1).padStart(2, "0");
}


/* ============================================================
   FULLSCREEN ENGINE
   ============================================================ */

async function toggleFullscreen() {

    try {

        if (!document.fullscreenElement) {

            await document.documentElement.requestFullscreen();

        } else {

            await document.exitFullscreen();

        }

    } catch (error) {

        console.warn(
            "Fullscreen could not be activated:",
            error
        );

    }
}


function updateFullscreenButton() {

    if (!fullscreenButton) return;

    fullscreenButton.textContent =
        document.fullscreenElement ? "⛶" : "⛶";

    fullscreenButton.title =
        document.fullscreenElement
            ? "Exit fullscreen"
            : "Enter fullscreen";
}


document.addEventListener(
    "fullscreenchange",
    updateFullscreenButton
);


/* ============================================================
   BUTTON EVENT LISTENERS
   ============================================================ */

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


/* ============================================================
   KEYBOARD CONTROLS
   ============================================================ */

document.addEventListener("keydown", event => {

    const target = event.target;

    if (
        target &&
        target.closest("input, textarea, select, button, a")
    ) {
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

        if (document.fullscreenElement) {
            return;
        }

        if (presentationActive) {
            returnToWaiting();
        }

    }

    if (
        event.key.toLowerCase() === "f" &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey
    ) {

        toggleFullscreen();

    }

});


/* ============================================================
   RESPONSIVE PARTICLE REGENERATION
   ============================================================ */

window.addEventListener("resize", () => {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {

        createParticles();

    }, 250);

});


/* ============================================================
   PREVENT ACCIDENTAL BROWSER NAVIGATION
   ============================================================ */

document.addEventListener("keydown", event => {

    if (
        event.altKey &&
        ["ArrowLeft", "ArrowRight"].includes(event.key)
    ) {

        event.preventDefault();

    }

});


/* ============================================================
   INITIALIZATION
   ============================================================ */

function initializeExhibition() {

    createParticles();

    showWaitingScreen();

    updateFullscreenButton();

    console.clear();

    console.log(
        "%c ROAMX GOLD PREMIUM ",
        "background:#080808;color:#e8c96a;font-size:20px;font-weight:bold;padding:12px;border:1px solid #d4af37;"
    );

    console.log(
        "%c NSITE 2K26 | SCIENCE TALENT SEARCH ",
        "color:#d4af37;font-size:12px;font-weight:bold;"
    );

    console.log(
        "%c Designed & Developed by Sabarish P ",
        "color:#aaa;font-size:11px;"
    );

    console.log(
        "ROAMX exhibition system initialized successfully."
    );

    console.log(
        "Waiting for the presentation command..."
    );

}


/* ============================================================
   START SYSTEM
   ============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeExhibition
    );

} else {

    initializeExhibition();

}


/* ============================================================
   END OF ROAMX GOLD PREMIUM ENGINE
   ============================================================ */
