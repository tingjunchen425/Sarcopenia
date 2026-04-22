# Changelog

所有重要的版本變更都會記錄在此檔案中。
格式參考 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/)。

---

## [Unreleased]

---

## [1.1.1] - 2026-04-22

### Added
- 優化攝影機選擇 UI（`AIVision`），實作裝置感知（Device-aware）的鏡頭選擇系統，可列出並切換所有可用的視訊輸入裝置，完整支援桌機與行動裝置的多鏡頭切換。

### Fixed
- 修正 `package.json` 中的腳本設定，確保跨平台的本地 NPM 執行相容性。

---

## [1.1.0] - 2026-04-22

### Added
- 整合 `@mediapipe/tasks-vision` JavaScript SDK，在瀏覽器端執行即時姿態偵測
- `AIVision.tsx` 新增 `useChairTest` Hook，負責管理 MediaPipe 模型載入、攝影機啟動與偵測迴圈
- 新增 `StsSession` 類別（移植自 Python），處理起立蹲下測試的狀態機邏輯（計數、階段判斷、時間紀錄）
- 新增 `kneeAngleDeg`、`pickSide`、`calcPoseAngle` 三個姿態分析工具函式（移植自 Python）
- 新增模型載入狀態顯示（`idle` / `loading` / `ready` / `error`），提供用戶載入進度回饋
- `public/.htaccess` 加入 SPA fallback 路由規則，支援 cPanel 靜態部署

### Fixed
- 移除對 Python 後端的所有依賴，解決 cPanel 共享主機因缺少 `libGLESv2.so.2` 導致 MediaPipe Python SDK 無法啟動的問題
- 移除 `cv2.imshow` 等 GUI 相關呼叫，修復無顯示螢幕伺服器環境下的啟動錯誤
- 修復 Python `print()` 使用中文字元導致的 `UnicodeEncodeError`（`ascii codec` 問題）
- 移除 `WebSocket` 傳輸影像幀的架構，消除 cPanel Phusion Passenger 不支援 WebSocket 的限制

### Improved
- 前端攝影機畫面與骨架疊加圖直接渲染於 `<canvas>`，減少一次 base64 編解碼的網路往返延遲
- 專案結構簡化：移除整個 `backend/` 目錄，純前端部署僅需上傳 `dist/` 至 `public_html`
- `vite.config.ts` 移除 `copyBackendPlugin`，build 流程更簡潔
- `requirements.txt` 由 8 個套件精簡至僅 `flask` + `flask-cors`（後續已完全移除後端）

---

## [1.0.0] - YYYY-MM-DD

### Added
- （描述新增的功能）

### Fixed
- （描述修復的 Bug）

### Improved
- （描述效能或體驗上的改善）

### Changed
- （描述行為變更但非修復的項目）

### Removed
- （描述移除的功能或檔案）

### Deprecated
- （描述即將在未來版本移除的功能）

### Security
- （描述安全性相關修補）
