/* 首頁：色紙輪流拼成三種作品（服務、資料、活動） */
(function () {
  const SCENES = ["service", "data", "event"];
  const HOLD_TIME = 5200; // 每個畫面停多久（毫秒）
  const pieces = document.querySelector(".hero .pieces");

  window.showPieces(pieces, SCENES[0]);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let index = 0;
  setInterval(() => {
    if (document.hidden) return;
    index = (index + 1) % SCENES.length;
    window.showPieces(pieces, SCENES[index]);
  }, HOLD_TIME);
})();
