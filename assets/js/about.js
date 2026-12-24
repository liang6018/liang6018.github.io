/* 關於我：中間的線跟著捲動往下畫 */
(function () {
  const story = document.querySelector(".story");
  const line = document.querySelector(".story-line.on");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function paint() {
    const box = story.getBoundingClientRect();
    const progress = (innerHeight * 0.62 - box.top) / box.height;
    line.style.setProperty("--p", `${Math.min(1, Math.max(0, progress)) * 100}%`);
  }

  addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
  addEventListener("resize", paint);
  paint();
})();
