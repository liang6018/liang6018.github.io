/* 首頁：標語換一句，照片上方的色紙就拼出對應的畫面 */
(function () {
  const words = document.querySelectorAll(".rot b");
  const pieces = document.querySelector(".hero .pieces");
  const HOLD_TIME = 4600; // 每一句停多久（毫秒）

  window.showPieces(pieces, words[0].dataset.scene);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let index = 0;
  setInterval(() => {
    if (document.hidden) return;
    const leaving = words[index];
    leaving.classList.replace("on", "out");
    setTimeout(() => leaving.classList.remove("out"), 500);
    index = (index + 1) % words.length;
    words[index].classList.add("on");
    window.showPieces(pieces, words[index].dataset.scene);
  }, HOLD_TIME);
})();
