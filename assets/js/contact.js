/* 複製信箱 */
(function () {
  const button = document.querySelector("#copyMail");
  const mail = document.querySelector("#mail");
  if (!button) return;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(mail.textContent.trim());
      button.textContent = "已複製";
    } catch {
      getSelection().selectAllChildren(mail); // 不能自動複製時，先幫忙選取文字
      button.textContent = "已選取，請按 Ctrl+C";
    }
    setTimeout(() => (button.textContent = "複製信箱"), 1800);
  });
})();
