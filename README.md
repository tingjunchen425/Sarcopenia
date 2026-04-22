# Muloss - 肌少症檢測 App (純前端架構)

此專案為基於 Vite + React + TypeScript 打造的肌少症檢測 Web App。最初版設計稿來源為 [Figma](https://www.figma.com/design/OednzSltgScNXndw7ACfTA/%E8%82%8C%E5%B0%91%E7%97%87App-UI%E8%A8%AD%E8%A8%88)。

自版本 1.1.0 起，本專案迎來重大架構變更，將後端 Python 的姿態偵測邏輯完全移植至前端瀏覽器端執行，打造出一個 **純前端 (Pure Frontend)** 架構。

## ✨ 核心特色

- **純前端運算**: 移除所有對 Python 後端的依賴，使用 `@mediapipe/tasks-vision` JavaScript SDK 在使用者裝置上進行即時姿態偵測。
- **無縫攝影機支援**: 完整支援桌機與行動裝置的攝影機，並提供裝置感知的攝影機選擇介面，可自由切換鏡頭。
- **起立蹲下測試 (Sit-to-Stand Test)**: 內建智慧計算邏輯，分析關節角度來判斷起立與蹲下的階段與次數。

## 🚀 開發與執行 (Local Development)

請確保您的環境中已安裝 [Node.js](https://nodejs.org/)。

1. 安裝依賴套件:
   ```bash
   npm install
   ```

2. 啟動開發伺服器:
   ```bash
   npm run dev
   ```

3. 開啟瀏覽器並前往終端機顯示的本地網址 (例如 `http://localhost:5173`)。

## 📦 部署說明 (Deployment)

由於已經移除了所有後端依賴，部署變得極為簡單，可以直接部署為靜態網站 (SPA)。

1. 建置生產版本檔案:
   ```bash
   npm run build
   ```

2. 部署 `dist/` 資料夾:
   將 `dist/` 目錄內的檔案上傳至任何支援靜態檔案的網頁代管服務（如 GitHub Pages, Vercel, Netlify，或是傳統的 cPanel 共享主機）。
   *(註：專案的 `public/` 目錄已包含 `.htaccess` 以支援 Apache/cPanel 的 SPA 路由 fallback)*