/* 捲動到才浮現：.reveal 往上淡入，.wipe 圖片由上往下展開 */
(function () {
  const items = document.querySelectorAll(".reveal, .wipe");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (el) => el.classList.add("in");

  if (calm || !("IntersectionObserver" in window)) {
    items.forEach(show);
    return;
  }

  items.forEach((el) => {
    // .wipe 一開始被裁切到沒有面積，所以改觀察它的外層
    const target = el.classList.contains("wipe") ? el.parentElement : el;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show(el);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(target);
  });
})();
