/*
 * 全站共用的選單、頁尾與深淺色切換。
 * 要新增或改名分頁，只改下面的 PAGES。
 */
(function () {
  const PAGES = [
    ["", "首頁"],
    ["about/", "關於我"],
    ["skills/", "技能與專長"],
    ["projects/", "專案作品"],
    ["awards/", "競賽紀錄"],
    ["club/", "社團幹部經歷"],
    ["contact/", "聯絡我"],
  ];

  const root = document.documentElement;
  // 網站根目錄：從這支檔案自己的位置往上兩層
  const home = new URL("../../", document.currentScript.src).href;
  const here = location.href
    .replace(/[?#].*$/, "")
    .replace(/index\.html$/, "")
    .replace(home, "");
  // 作品案例頁（blog/…）在選單上算「專案作品」
  const current = here.startsWith("blog/") ? "projects/" : here;

  const link = ([path, name]) =>
    `<li><a href="${home}${path}"${path === current ? ' aria-current="page"' : ""}>${name}</a></li>`;

  const HEADER = `
    <div class="wrap">
      <a class="brand" href="${home}"><span class="seal" aria-hidden="true">良</span>陳昱良</a>
      <nav aria-label="主選單"><ul id="menu">${PAGES.map(link).join("")}</ul></nav>
      <button class="icon-btn theme-btn" type="button" aria-label="切換深色或淺色">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>
      </button>
      <button class="icon-btn menu-btn" type="button" aria-label="開啟選單" aria-controls="menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>
      </button>
    </div>`;

  const FOOTER = `
    <svg class="footer-art" viewBox="0 0 1600 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path class="h1" d="M0 96C33 90 137 62 200 60C263 58 313 87 380 84C447 81 527 41 600 40C673 39 747 76 820 78C893 80 967 51 1040 52C1113 53 1197 84 1260 84C1323 84 1363 52 1420 50C1477 48 1570 70 1600 74V150H0Z"/>
      <path class="h2" d="M0 112C43 109 173 97 260 96C347 95 430 106 520 104C610 102 703 84 800 84C897 84 1007 104 1100 104C1193 104 1277 87 1360 86C1443 85 1560 98 1600 100V150H0Z"/>
      <g transform="translate(1180 112) scale(0.42)"><g class="boat">
        <path class="paper" d="M4 -10V-92Q58 -62 62 -10Z"/>
        <path class="sun" d="M-4 -10V-78Q-34 -46 -38 -10Z"/>
        <path class="ink" d="M-50 -4H72L54 20H-34ZM-1.500 -96H1.500V-4H-1.500Z"/>
      </g></g>
      <path class="sea2 wave slow" d="M-140 112q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0q35 -6 70 0t70 0V150H-140Z"/>
      <path class="sea3 wave back" d="M-180 130q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0q45 -7 90 0t90 0V150H-180Z"/>
    </svg>
    <div class="strip"><div class="wrap"><span>© 2026 陳昱良</span><span>台灣高雄</span></div></div>`;

  root.classList.add("js");
  document.querySelector("header.nav").innerHTML = HEADER;

  function setUpTheme() {
    document.querySelector(".theme-btn").addEventListener("click", () => {
      const isDark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = isDark ? "light" : "dark";
      try {
        localStorage.setItem("theme", root.dataset.theme);
      } catch {
        // 瀏覽器不允許儲存時，只在這一頁生效
      }
    });
  }

  function setUpMenu() {
    const menu = document.querySelector("#menu");
    const button = document.querySelector(".menu-btn");
    const toggle = (open) => {
      menu.classList.toggle("open", open);
      button.setAttribute("aria-expanded", open);
    };
    button.addEventListener("click", () => toggle(!menu.classList.contains("open")));
    document.addEventListener("keydown", (event) => event.key === "Escape" && toggle(false));
    document.addEventListener("click", (event) => event.target.closest(".nav") || toggle(false));
  }

  // 直接在電腦上點兩下打開時，資料夾連結要補上 index.html 才開得了
  function fixLocalLinks() {
    if (location.protocol !== "file:") return;
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.protocol === "file:") a.href = a.href.replace(/\/(#.*)?$/, "/index.html$1");
    });
  }

  setUpTheme();
  setUpMenu();
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("footer").innerHTML = FOOTER;
    fixLocalLinks();
  });
})();
