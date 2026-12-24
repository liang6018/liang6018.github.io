/*
 * 會動的色紙：同一組 16 張色紙，散開後重新拼成不同的畫面。
 * 用法：<div class="pieces" data-scene="service"></div>，捲到時會自己拼起來，滑鼠移上去再拼一次。
 *
 * 要改圖案就改 SCENES。每列是一張色紙：[左, 上, 寬, 高, 圓角, 旋轉角度, 動作]
 * 畫面大小是 440 × 320，順序對應 COLORS，後面的蓋住前面的；0 代表這張不用。
 */
(function () {
  const COLORS = [
    ...["navy", "paper", "red", "red", "blue", "blue", "blue", "light"],
    ...["light", "amber", "amber", "navy", "navy", "navy", "paper", "paper"],
  ];

  const SCENES = {
    // 能落地的服務：手機上的 QR 和按鈕，旁邊是使用者的回饋
    service: [
      [146, 6, 148, 308, 24],
      [155, 30, 130, 256, 10],
      [312, 40, 104, 62, "20px 20px 20px 4px", 4],
      [178, 238, 84, 26, 13, 0, "pulse"],
      [26, 128, 104, 72, "20px 20px 4px 20px", -5],
      [246, 134, 18, 18, 3],
      [226, 114, 14, 14, 3],
      [178, 188, 84, 9, 5],
      [178, 206, 56, 9, 5],
      [40, 146, 36, 36, 18, -5, "hop"],
      [336, 158, 60, 60, 30, 0, "hop"],
      [172, 56, 42, 42, 7],
      [226, 56, 42, 42, 7],
      [172, 112, 42, 42, 7],
      [184, 68, 18, 18, 3],
      [238, 68, 18, 18, 3],
    ],
    // 看得懂的資料：長條圖，最高的那一條標成紅色
    data: [
      [14, 296, 412, 10, 5],
      [34, 14, 372, 282, 14],
      [262, 100, 44, 172, 6],
      [330, 40, 58, 58, 29],
      [118, 176, 44, 96, 6],
      [190, 142, 44, 130, 6],
      [334, 150, 44, 122, 6],
      [62, 208, 44, 64, 6],
      [62, 82, 74, 10, 5],
      [274, 66, 20, 20, 10, 0, "hop"],
      0,
      [62, 42, 150, 16, 8],
      [54, 272, 332, 4, 2],
      0,
      [346, 56, 26, 26, 13],
      0,
    ],
    // 大家想參加的活動：舞台、主持人和台下的觀眾
    event: [
      [30, 226, 380, 24, 4],
      [72, 26, 296, 200, 6],
      [34, 14, 62, 212, "6px 6px 30px 6px"],
      [344, 14, 62, 212, "6px 6px 6px 30px"],
      [130, 52, 180, 40, 8],
      [92, 262, 54, 70, "27px 27px 0 0", 0, "hop"],
      [294, 260, 54, 70, "27px 27px 0 0", 0, "hop"],
      [24, 268, 54, 70, "27px 27px 0 0", 0, "hop"],
      [226, 268, 54, 70, "27px 27px 0 0", 0, "hop"],
      [112, 114, 34, 34, 17, 0, "pulse"],
      [294, 114, 34, 34, 17, 0, "pulse"],
      [204, 112, 32, 32, 16],
      [192, 150, 56, 76, "26px 26px 4px 4px"],
      [160, 260, 54, 70, "27px 27px 0 0", 0, "hop"],
      [362, 266, 54, 70, "27px 27px 0 0", 0, "hop"],
      [158, 68, 124, 8, 4],
    ],
    // 釐清問題：把零散的便條分成三堆，圈出重點
    notes: [
      [20, 14, 400, 292, 14],
      [32, 26, 376, 268, 8],
      [292, 78, 92, 60, 6, 2],
      [292, 146, 92, 60, 6, -2],
      [56, 78, 92, 60, 6, -2],
      [56, 146, 92, 60, 6, 1],
      [56, 214, 92, 60, 6, -1],
      [174, 78, 92, 60, 6, 2],
      [174, 146, 92, 60, 6, -1],
      [292, 214, 92, 60, 6, 3, "pulse"],
      0,
      [56, 48, 60, 12, 6],
      [174, 48, 60, 12, 6],
      [292, 48, 60, 12, 6],
      [306, 96, 60, 8, 4, 2],
      [306, 164, 60, 8, 4, -2],
    ],
    // 競賽：獎盃和頒獎台
    trophy: [
      [146, 236, 148, 90, "6px 6px 0 0"],
      0,
      [124, 24, 192, 16, 8],
      [205, 170, 30, 40, 4],
      [20, 270, 126, 56, "6px 0 0 0"],
      [294, 286, 126, 40, "0 6px 0 0"],
      0,
      [48, 96, 26, 26, 5, 20, "hop"],
      [366, 130, 26, 26, 13, 0, "hop"],
      [92, 44, 256, 88, 44],
      [136, 30, 168, 148, "10px 10px 84px 84px"],
      [172, 206, 96, 30, "8px 8px 0 0"],
      0,
      0,
      [196, 70, 48, 48, 24, 0, "pulse"],
      [204, 258, 32, 32, 16],
    ],
    // 聯絡：一來一往的對話
    chat: [
      [150, 112, 250, 78, "26px 26px 6px 26px"],
      [30, 14, 260, 78, "26px 26px 26px 6px"],
      [54, 38, 30, 30, 15],
      0,
      [100, 34, 160, 12, 6],
      0,
      0,
      [100, 58, 104, 12, 6],
      [30, 210, 180, 78, "26px 26px 26px 6px"],
      [346, 136, 30, 30, 15],
      0,
      [66, 241, 18, 18, 9, 0, "hop"],
      [111, 241, 18, 18, 9, 0, "hop"],
      [156, 241, 18, 18, 9, 0, "hop"],
      [174, 134, 150, 12, 6],
      [174, 158, 96, 12, 6],
    ],
  };

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LOOSE_TIME = 650; // 散開後停多久才開始拼（毫秒）

  function place(sheet, [x, y, w, h, radius = 0, angle = 0, move = ""]) {
    const values = { x, y, w, h, angle: `${angle}deg` };
    for (const [name, value] of Object.entries(values)) sheet.style.setProperty(`--${name}`, value);
    sheet.style.borderRadius = typeof radius === "number" ? `${radius}px` : radius;
    sheet.dataset.move = move;
  }

  // 散開：每張都變成便條大小，歪歪地散在畫面上
  function scatter(sheet, i) {
    const column = (i * 7) % 5;
    const row = (i * 3) % 4;
    place(sheet, [18 + column * 84 + (i % 3) * 9, 8 + row * 76 + (i % 2) * 14, 54, 54, 6, ((i * 47) % 60) - 30]);
    sheet.style.opacity = 1;
  }

  function assemble(sheet, i, scene) {
    const spot = scene[i];
    if (spot) place(sheet, spot);
    else sheet.style.opacity = 0;
  }

  function show(box, name) {
    const sheets = [...box.children];
    clearTimeout(box.timer);
    if (calm) {
      sheets.forEach((sheet, i) => assemble(sheet, i, SCENES[name]));
      return;
    }
    sheets.forEach(scatter);
    box.timer = setTimeout(() => sheets.forEach((sheet, i) => assemble(sheet, i, SCENES[name])), LOOSE_TIME);
  }

  document.querySelectorAll(".pieces").forEach((box) => {
    COLORS.forEach((color, i) => {
      const sheet = document.createElement("i");
      sheet.className = color;
      sheet.style.setProperty("--order", i);
      scatter(sheet, i);
      box.append(sheet);
    });

    const { scene } = box.dataset;
    if (!scene) return; // 首頁的由 home.js 控制
    if (calm) return show(box, scene);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show(box, scene);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(box);
    box.addEventListener("pointerenter", () => show(box, scene));
  });

  window.showPieces = show;
})();
