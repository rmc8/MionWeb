import type { Dictionary } from "./ja";

const zhHant: Dictionary = {
  meta: {
    title: "Mion — 自架 Podcast 伺服器",
    description:
      "以 Rust（Laravel for Rust）、SvelteKit 與 Docker 打造的自架 Podcast 伺服器。支援 20 種語言、離線播放、智慧播放清單、Podcasting 2.0、本機音訊匯入、收聽統計、轉寫與全文搜尋、S3 相容儲存空間、OIDC/MFA、gPodder 同步與內建 MCP 伺服器。",
  },
  nav: {
    features: "功能",
    architecture: "架構",
    quickstart: "快速開始",
    sponsor: "支持",
    github: "GitHub",
    themeToggle: "切換主題",
    languageLabel: "切換語言",
  },
  hero: {
    logoAlt: "Mion 標誌",
    badge: "自架 Podcast 伺服器 · GPLv3",
    titleLine1: "在自己的伺服器上，",
    titleLine2: "自由收聽 Podcast。",
    description:
      "是以 Rust、SvelteKit 與 Docker 打造的自架 Podcast 伺服器。訂閱管理、舒適播放、離線儲存、收聽統計，全都在一個簡單的環境中完成。",
    startWithDocker: "使用 Docker 開始",
    viewOnGithub: "在 GitHub 查看",
    preview: {
      home: "首頁",
      connected: "已連線",
      latestEpisodes: "最新單集",
      playToday: "一起播放今天的單集",
      episode1Title: "用 Rust 打造自架伺服器的設計筆記",
      episode1Meta: "Tech Log FM · 剩餘 24 分鐘 · 含章節",
      saved: "已儲存",
      episode2Title: "離線播放與進度同步的原理",
      episode2Meta: "Audio Craft · 38 分鐘 · 未播放",
      playNext: "接下來播放",
      episode3Title: "回顧一年的收聽紀錄",
      episode3Meta: "Daily Notes · 19 分鐘 · 已播放",
      done: "已完成",
      summaryTitle: "收聽摘要（範例）",
      totalTime: "累計收聽時間 · 倍速節省 21.6 小時",
      heatmapCaption: "活動熱力圖（示意）",
      voiceBoost: "人聲增強",
      stopAfterEpisode: "本集結束後停止",
    },
  },
  features: {
    eyebrow: "功能",
    heading: "每天收聽所需的功能，恰到好處。",
    description:
      "從發掘節目到離線播放、收聽回顧，全部整合在一個自架伺服器中。",
    items: [
      {
        title: "探索與訂閱",
        description:
          "除了直接輸入 RSS 網址訂閱，還可以透過依國家、語言分類的目錄搜尋與排行榜發掘節目。支援分類、標籤、最愛與已儲存搜尋、OPML 匯入／匯出，以及跨節目追蹤 Podcasting 2.0 演出者。",
        tags: ["RSS", "排行榜", "OPML", "演出者追蹤"],
      },
      {
        title: "舒適的播放體驗",
        description:
          "支援變速播放、片頭／片尾與廣告跳過、恢復時自動倒轉、章節、可定位的 soundbites、睡眠計時器（可本集結束後停止）、人聲增強、長標題跑馬燈捲動與鍵盤快速鍵。",
        tags: ["變速", "跳過", "章節"],
      },
      {
        title: "佇列與播放清單",
        description:
          "把想聽的單集加入佇列連續播放，並可批次加入播放清單。可透過拖放重新排序佇列或播放清單，並使用條件式智慧播放清單將符合條件的單集加入佇列。針對每個節目開啟自動加入佇列，讓新單集直接進入佇列。",
        tags: ["連續播放", "智慧播放清單", "拖放"],
      },
      {
        title: "離線與自動管理",
        description:
          "支援在裝置上離線儲存單集並同步播放進度。可上傳本機音訊檔案或資料夾、編輯 Podcast 與單集中繼資料及章節，並使用 S3 相容儲存空間、轉寫與全文搜尋，同時依賴定期維護與每日 SQLite 備份。",
        tags: ["Service Worker", "本機音訊", "S3", "全文搜尋"],
      },
      {
        title: "收聽統計與年度回顧",
        description:
          "視覺化累計收聽時間、活動熱力圖、最長連續天數、倍速與跳過節省的時間、星期與時段趨勢，以及年度「這一年」回顧畫面。",
        tags: ["熱力圖", "年度摘要"],
      },
      {
        title: "多裝置與 20 種語言",
        description:
          "提供 OIDC（PKCE S256）SSO、TOTP MFA、一次性 API 金鑰、gPodder API v2 同步、內建 MCP 伺服器與 OpenAPI 規格，方便連接外部、AI 與行動用戶端。可切換 20 種介面語言與淺色／深色主題。",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "鍵盤快速鍵",
    shortcutsDescription: "在桌面上也能只用鍵盤完成所有操作。",
    shortcuts: ["播放 / 暫停", "倒退 15 秒 / 前進 30 秒", "切換靜音", "調整播放速度"],
    languagesTitle: "支援 20 種語言",
    languagesDescription: "可隨時在設定中切換顯示語言。",
  },
  architecture: {
    eyebrow: "架構",
    heading: "結構簡單，便於長期維護。",
    description: "儲存庫清楚分離了後端、Web 前端與 Docker 設定。",
    details: [
      "輕量高速的 Rust 後端，提供驗證（OIDC/MFA）、RSS 取得、轉寫／全文搜尋、S3 相容儲存空間、gPodder 同步、MCP 伺服器與 OpenAPI 規格。",
      "以 adapter-static 建置的高速 SPA，支援離線儲存、隨封面連動的主題表現與長標題跑馬燈捲動。",
      "發佈於 GHCR 的 linux/amd64 與 linux/arm64 多架構 Docker 映像檔，可在 Apple Silicon Mac 與 Raspberry Pi 5 上輕量自架。",
    ],
  },
  quickstart: {
    eyebrow: "快速開始",
    heading: "用 Docker 立即啟動。",
    descriptionBeforeFile: "",
    descriptionAfterFile: " 已準備好，包含資料庫與媒體持久化在內，一個指令即可啟動。",
    setupNote:
      "首次存取時會開啟建立管理員帳號的設定畫面，隨後即可開始訂閱 RSS 來源。",
    openRepo: "開啟儲存庫",
    readReadme: "閱讀 README",
    composeLabel: "Docker Compose（推薦）",
    localDevLabel: "本機開發（Backend / Web）",
    copy: "複製",
    copied: "已複製",
    copyFailed: "失敗",
  },
  sponsor: {
    eyebrow: "支持",
    heading: "支持開發",
    description:
      "Mion 是以 GPLv3 授權開發的開源專案。如果你喜歡它，可以透過以下平台支持開發。",
    descriptions: [
      "透過 GitHub 進行單次或持續的開發支持。",
      "請開發者喝杯咖啡，任何金額都很感謝。",
      "可在日本國內附上留言發送支持。",
      "查看原始碼、回報問題或以 Star 支持我們。",
    ],
  },
  footer: {
    license: "GPLv3 授權",
  },
};

export default zhHant;
