
document.addEventListener("DOMContentLoaded", () => {
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const fullscreenLabel = document.getElementById("fullscreenLabel");
  const beginButton = document.getElementById("beginButton");
  const beginLabel = document.getElementById("beginLabel");
  const beginArrow = document.getElementById("beginArrow");
  const welcomeStatus = document.getElementById("welcomeStatus");

  const PROJECT_URL = "https://peterparker765890-star.github.io/roamx-live-city/";

  // FULLSCREEN SUPPORT
  async function toggleFullscreen() {
    try {
      const isFullscreen =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement;

      if (isFullscreen) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      } else {
        const page = document.documentElement;

        if (page.requestFullscreen) {
          await page.requestFullscreen();
        } else if (page.webkitRequestFullscreen) {
          page.webkitRequestFullscreen();
        } else if (page.msRequestFullscreen) {
          page.msRequestFullscreen();
        } else {
          throw new Error("Fullscreen is not supported by this browser.");
        }
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
      if (welcomeStatus) {
        welcomeStatus.querySelector("span:last-child").textContent =
          "FULLSCREEN UNAVAILABLE · USE YOUR BROWSER FULLSCREEN OPTION";
      }
    }
  }

  function updateFullscreenLabel() {
    const isFullscreen =
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement;

    if (!fullscreenLabel) return;

    fullscreenLabel.textContent = isFullscreen ? "EXIT FULL SCREEN" : "FULL SCREEN";
    fullscreenBtn?.setAttribute(
      "aria-label",
      isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
    );
  }

  fullscreenBtn?.addEventListener("click", toggleFullscreen);

  document.addEventListener("fullscreenchange", updateFullscreenLabel);
  document.addEventListener("webkitfullscreenchange", updateFullscreenLabel);
  document.addEventListener("MSFullscreenChange", updateFullscreenLabel);

  // F KEY TO TOGGLE FULLSCREEN
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

    if (typing || event.ctrlKey || event.altKey || event.metaKey) return;

    if (event.key.toLowerCase() === "f") {
      event.preventDefault();
      toggleFullscreen();
    }
  });

  // MANUAL WELCOME -> PROJECT LAUNCH
  let experienceStarted = false;

  beginButton?.addEventListener("click", () => {
    if (!experienceStarted) {
      experienceStarted = true;

      beginLabel.textContent = "OPEN LIVE ROAMX";
      beginArrow.textContent = "↗";

      welcomeStatus.querySelector("span:last-child").textContent =
        "EXPERIENCE INITIATED · ROAMX IS READY";

      document.body.classList.add("experience-started");
      return;
    }

    window.location.href = PROJECT_URL;
  });

  // Pause the rolling feature showcase when the browser tab is hidden
  const marquee = document.getElementById("marqueeTrack");

  document.addEventListener("visibilitychange", () => {
    if (!marquee) return;
    marquee.style.animationPlayState =
      document.hidden ? "paused" : "";
  });

  updateFullscreenLabel();
});
