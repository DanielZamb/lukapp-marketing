const scene = document.querySelector("[data-coin-scene]");

if (scene) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    scene.style.removeProperty("--tilt-x");
    scene.style.removeProperty("--tilt-y");
  };

  scene.addEventListener("pointermove", (event) => {
    if (motion.matches || !pointer.matches) return;
    const bounds = scene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      scene.style.setProperty("--tilt-x", `${-y * 12}deg`);
      scene.style.setProperty("--tilt-y", `${x * 16}deg`);
    });
  });
  scene.addEventListener("pointerleave", reset);
  motion.addEventListener("change", reset);
  pointer.addEventListener("change", reset);
}
