/* 中間那條線跟著捲動往下畫 */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const trails = document.querySelectorAll(".trail");

  function paint() {
    trails.forEach((trail) => {
      const box = trail.getBoundingClientRect();
      const progress = (innerHeight * 0.62 - box.top) / box.height;
      trail.style.setProperty("--p", `${Math.min(1, Math.max(0, progress)) * 100}%`);
    });
  }

  addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
  addEventListener("resize", paint);
  paint();
})();
