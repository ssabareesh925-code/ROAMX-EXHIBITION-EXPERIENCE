
/* =========================================================
   ROAMX GOLD PREMIUM
   PRESENTATION CONTROLLER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* -------------------- ELEMENTS -------------------- */

    const screens = Array.from(
        document.querySelectorAll(".screen")
    );

    const startButton = document.getElementById("startPresentation");
    const previousButton = document.getElementById("previousButton");
    const nextButton = document.getElementById("nextButton");
    const restartButton = document.getElementById("restartButton");

    const progressFill = document.getElementById("progressFill");
    const screenCounter = document.getElementById("screenCounter");
    const currentSection = document.getElementById("currentSection");

    /* -------------------- CONFIGURATION -------------------- */

    const sectionNames = [
        "WELCOME",
        "INTRODUCTION",
        "THE CHALLENGE",
        "OUR SOLUTION",
        "PLATFORM CAPABILITIES",
        "TECHNOLOGY",
        "OUR IMPACT",
        "LIVE PLATFORM",
        "THANK YOU"
    ];

    const TOTAL_SCREENS = screens.length;

    let currentIndex = 0;
    let isTransitioning = false;

    let touchStartX = 0;
    let touchStartY = 0;

    /* -------------------- VALIDATION -------------------- */

    if (!TOTAL_SCREENS) {
        console.error("ROAMX: No presentation screens found.");
        return;
    }

    if (
        !startButton ||
        !previousButton ||
        !nextButton ||
        !restartButton ||
        !progressFill ||
        !screenCounter ||
        !currentSection
    ) {
        console.error("ROAMX: One or more required controls are missing.");
        return;
    }

    /* -------------------- SCREEN NAVIGATION -------------------- */

    function showScreen(index) {

        if (isTransitioning) return;

        const safeIndex = Math.max(
            0,
            Math.min(index, TOTAL_SCREENS - 1)
        );

        if (safeIndex === currentIndex) {
            updateControls();
            return;
        }

        isTransitioning = true;

        screens.forEach((screen, i) => {

            screen.classList.toggle(
                "active",
                i === safeIndex
            );

            screen.setAttribute(
                "aria-hidden",
                i === safeIndex ? "false" : "true"
            );

        });

        currentIndex = safeIndex;

        updateControls();

        window.setTimeout(() => {
            isTransitioning = false;
        }, 700);

    }

    /* -------------------- NEXT SCREEN -------------------- */

    function nextScreen() {

        if (currentIndex < TOTAL_SCREENS - 1) {
            showScreen(currentIndex + 1);
        }

    }

    /* -------------------- PREVIOUS SCREEN -------------------- */

    function previousScreen() {

        if (currentIndex > 0) {
            showScreen(currentIndex - 1);
        }

    }

    /* -------------------- RESTART -------------------- */

    function restartPresentation() {

        if (currentIndex === 0) {
            updateControls();
            return;
        }

        showScreen(0);

    }

    /* -------------------- CONTROL UPDATES -------------------- */

    function updateControls() {

        const displayNumber = String(currentIndex + 1).padStart(2, "0");
        const totalNumber = String(TOTAL_SCREENS).padStart(2, "0");

        const progress = (
            ((currentIndex + 1) / TOTAL_SCREENS) * 100
        );

        progressFill.style.width = `${progress}%`;

        screenCounter.textContent =
            `${displayNumber} / ${totalNumber}`;

        currentSection.textContent =
            sectionNames[currentIndex] || "ROAMX";

        previousButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex === TOTAL_SCREENS - 1;

        startButton.textContent =
            currentIndex === 0
                ? "ENTER EXPERIENCE"
                : "PRESENTATION STARTED";

        screens.forEach((screen, i) => {

            screen.setAttribute(
                "aria-hidden",
                i === currentIndex ? "false" : "true"
            );

        });

    }

    /* -------------------- BUTTON EVENTS -------------------- */

    startButton.addEventListener("click", () => {

        if (currentIndex === 0) {
            nextScreen();
        } else {
            showScreen(1);
        }

    });

    previousButton.addEventListener("click", previousScreen);

    nextButton.addEventListener("click", nextScreen);

    restartButton.addEventListener("click", restartPresentation);

    /* -------------------- KEYBOARD NAVIGATION -------------------- */

    document.addEventListener("keydown", (event) => {

        const activeElement = document.activeElement;

        const isTyping =
            activeElement &&
            (
                activeElement.tagName === "INPUT" ||
                activeElement.tagName === "TEXTAREA" ||
                activeElement.isContentEditable
            );

        if (isTyping) return;

        switch (event.key) {

            case "ArrowRight":
            case "PageDown":
            case " ":

                event.preventDefault();
                nextScreen();
                break;

            case "ArrowLeft":
            case "PageUp":

                event.preventDefault();
                previousScreen();
                break;

            case "Home":

                event.preventDefault();
                restartPresentation();
                break;

            case "End":

                event.preventDefault();
                showScreen(TOTAL_SCREENS - 1);
                break;

            case "f":
            case "F":

                if (!event.ctrlKey && !event.metaKey && !event.altKey) {
                    toggleFullscreen();
                }

                break;

            case "Escape":

                if (document.fullscreenElement) {
                    document.exitFullscreen();
                }

                break;

        }

    });

    /* -------------------- FULLSCREEN -------------------- */

    async function toggleFullscreen() {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn(
                "ROAMX: Fullscreen mode is unavailable.",
                error
            );

        }

    }

    /* -------------------- TOUCH NAVIGATION -------------------- */

    const presentation = document.getElementById("presentation");

    if (presentation) {

        presentation.addEventListener("touchstart", (event) => {

            const touch = event.changedTouches[0];

            touchStartX = touch.screenX;
            touchStartY = touch.screenY;

        }, { passive: true });

        presentation.addEventListener("touchend", (event) => {

            const touch = event.changedTouches[0];

            const differenceX = touch.screenX - touchStartX;
            const differenceY = touch.screenY - touchStartY;

            if (
                Math.abs(differenceX) > 70 &&
                Math.abs(differenceX) > Math.abs(differenceY)
            ) {

                if (differenceX < 0) {
                    nextScreen();
                } else {
                    previousScreen();
                }

            }

        }, { passive: true });

    }

    /* -------------------- INITIAL PRESENTATION STATE -------------------- */

    screens.forEach((screen, index) => {

        screen.classList.toggle("active", index === 0);

        screen.setAttribute(
            "aria-hidden",
            index === 0 ? "false" : "true"
        );

    });

    currentIndex = 0;

    updateControls();

    console.log(
        "ROAMX GOLD PREMIUM PRESENTATION INITIALIZED"
    );

    console.log(
        `Total presentation screens: ${TOTAL_SCREENS}`
    );

});
