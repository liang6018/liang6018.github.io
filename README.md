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
| `assets/css/art.css` | 剪紙風插畫的顏色與動態，白天和夜晚的顏色在最上面 |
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

**改插畫**：插畫直接畫在各頁的 `<svg>` 裡，頁尾那張在 `layout.js`。`sun`、`hill`、`sea` 等顏色統一在 `art.css`。

圖片放進 `images/` 前，先縮到寬 1600px 以內。
