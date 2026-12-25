/*
 * 點信箱卡片直接開寫信頁面：電腦開 Gmail 網頁版，手機交給內建的郵件 App。
 * 收件人取自卡片上的 mailto 連結，所以換信箱只要改 contact/index.html。
 */
(function () {
  const letter = document.querySelector(".letter");
  const isPhone = matchMedia("(pointer: coarse)").matches;
  if (isPhone) return;

  const address = letter.href.replace("mailto:", "");
  letter.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${address}`;
  letter.target = "_blank";
})();
