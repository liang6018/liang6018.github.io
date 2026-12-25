# 陳昱良的個人網站

https://liang6018.github.io/

純 HTML、CSS、JavaScript，沒有安裝或建置步驟。在電腦上點兩下 `index.html` 就能預覽，推到 `main` 就會上線。

## 檔案在哪裡

| 位置 | 內容 |
| --- | --- |
| `index.html` | 首頁 |
| `about/` `skills/` `projects/` `awards/` `club/` `contact/` | 每個分頁一個資料夾，內容都在裡面的 `index.html` |
| `blog/` | 每件作品的詳細頁 |
| `assets/css/base.css` | 全站共用樣式，顏色和字體在最上面 |
| `assets/css/pieces.css` | 會動的色紙：顏色與動態，也包含分頁橫幅 |
| `assets/css/trail.css`、`assets/js/trail.js` | 中間往下畫的線：技能頁的波浪、社團頁的時間軸 |
| `assets/js/pieces.js` | 色紙拼出的圖案，每張色紙的位置和大小都在 `SCENES` |
| `assets/css/其他.css` | 各分頁自己的樣式，檔名和分頁相同；作品詳細頁共用 `article.css` |
| `assets/js/layout.js` | 選單和頁尾，全站共用這一份 |
| `assets/js/其他.js` | 各分頁的互動，檔案開頭有說明 |
| `images/` | 圖片；`images/og/` 是分享到 LINE、LinkedIn 時的預覽圖 |

## 常見的修改

**改選單名稱或新增分頁**：改 `assets/js/layout.js` 最上面的 `PAGES`。

**改顏色**：改 `assets/css/base.css` 最上面。每行前面是淺色模式，後面是深色模式。

**新增一件作品**

1. 複製 `blog/` 裡最像的資料夾，改名並換掉內容。最上面的標題、描述和網址也要一起改。
2. 在 `projects/index.html` 複製一段 `<li class="work">` 貼到最上面。
3. 在 `sitemap.xml` 加一行新網址，讓搜尋引擎找得到。

**新增比賽**：在 `awards/index.html` 複製一段 `<article class="award">` 貼到最前面。

**新增社團經歷**：在 `club/index.html` 複製一段 `<article class="event">` 貼到最後面。

**新增技能**：在 `skills/index.html` 找到那一組，複製一段 `<li>`，改名稱、說明和作品連結。

**改信箱或社群連結**：信箱在 `contact/index.html`；Instagram、GitHub 卡片在 `about/` 和 `contact/`，頁尾的在 `assets/js/layout.js`。

**換首頁照片**：換掉 `images/me-stage.webp`（去背、加白邊的圖）。

**改插畫**：在 `assets/js/pieces.js` 的 `SCENES` 調整數字。頁面用 `<div class="pieces" data-scene="圖案名稱">` 指定要拼哪一張。

圖片放進 `images/` 前，先縮到寬 1600px 以內。
