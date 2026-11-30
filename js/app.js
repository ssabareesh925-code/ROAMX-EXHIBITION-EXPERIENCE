
document.addEventListener("DOMContentLoaded", () => {
  const orbit = document.getElementById("orbitSystem");
  const stage = document.querySelector(".orbit-stage");

  if (!orbit || !stage) return;

  // Subtle cinematic pointer movement on desktop
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (supportsHover) {
    stage.addEventListener("pointermove", (event) => {
      const bounds = stage.getBoundingClientRect();

      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      orbit.style.translate = `${x * 9}px ${y * 9}px`;
    });

    stage.addEventListener("pointerleave", () => {
      orbit.style.translate = "0 0";
    });
  }
});
