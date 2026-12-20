# HeartPath 3D — 學生下載版 App（PWA）部署說明

整個資料夾直接放上任一 **HTTPS 靜態網站** 就是可安裝、可離線使用的 App。不需要後端、資料庫或帳號登入，也不收集任何學生資料。

## 三選一上線方式

| 方式 | 適合 | 步驟 |
|---|---|---|
| **A. Firebase Hosting**（推薦，你已有 Firebase 經驗） | 想要穩定固定網址 | `npm i -g firebase-tools` → `firebase login` → 在本資料夾執行 `firebase init hosting`（public 填 `.`、SPA 選 No、不要覆寫 index.html）→ `firebase deploy` → 網址為 `https://<專案>.web.app` |
| **B. Vercel** | 已有 GitHub／Vercel 帳號 | 在本資料夾執行 `npx vercel --prod`，或把資料夾推上 GitHub 後在 Vercel 匯入（Framework 選 Other） |
| **C. Netlify Drop** | 最快、免指令 | 登入 app.netlify.com/drop，把整個資料夾拖進網頁即可 |

> 一定要是 **https** 網址，「安裝 App」與離線功能才會生效。直接雙擊 index.html 也能用，只是不能安裝。

## 學生怎麼安裝

| 裝置 | 操作 |
|---|---|
| Android（Chrome） | 開網址 → 點右上角「⬇ 安裝 App」，或 ⋮ →「安裝應用程式」 |
| iPhone／iPad | **用 Safari** 開網址 → 分享 → 「加入主畫面」 |
| Windows／Mac（Chrome、Edge） | 點「⬇ 安裝 App」或網址列右側 ⊕ |

第一次開啟會下載約 5.6 MB，完成後畫面會提示「已可離線使用 ✓」，之後在導管室沒網路也能用。

## 之後更新版本

1. 用新的 `index.html` 取代舊檔
2. 打開 `sw.js`，把第一行的 `VERSION` 改成新的字串（例如 `heartpath-v3.6`）
3. 重新部署（`firebase deploy` 或 `npx vercel --prod`）

學生下次開啟 App 時會在背景下載新版，提示「有新版本」，關掉 App 重新開啟後就會更新。網址與 QR code 都不用換。

## 檔案說明
- `index.html`：主程式（Three.js 與解剖模型已全部內嵌）
- `manifest.webmanifest`、`icon-*.png`、`apple-touch-icon.png`：App 名稱與圖示
- `sw.js`：離線快取
- `firebase.json`／`vercel.json`：兩種託管平台的快取設定
