/* 看獎狀：按鈕的 data-cert 是圖片位置，data-alt 是圖片說明 */
(function () {
  const dialog = document.querySelector("dialog.light");
  const image = dialog.querySelector("img");

  document.querySelectorAll("[data-cert]").forEach((button) => {
    button.addEventListener("click", () => {
      image.src = button.dataset.cert;
      image.alt = button.dataset.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener("click", (event) => event.target === image || dialog.close());
})();
