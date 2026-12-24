/* 首頁標語輪播 */
(function () {
  const words = document.querySelectorAll(".rot b");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let index = 0;
  setInterval(() => {
    const leaving = words[index];
    leaving.classList.replace("on", "out");
    setTimeout(() => leaving.classList.remove("out"), 500);
    index = (index + 1) % words.length;
    words[index].classList.add("on");
  }, 2800);
})();
