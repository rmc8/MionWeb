import type { Dictionary } from "./ja";

const zhHans: Dictionary = {
  meta: {
    title: "Mion — 自托管播客服务器",
    description:
      "一个自托管播客服务器，基于 Rust（Laravel for Rust）、SvelteKit 和 Docker 构建。支持 20 种语言、离线播放、智能播放列表、Podcasting 2.0、本地音频导入、收听统计、转写与全文搜索、S3 兼容存储、OIDC/MFA、gPodder 同步与内置 MCP 服务器。",
  },
  nav: {
    features: "功能",
    architecture: "架构",
    quickstart: "快速开始",
    sponsor: "支持",
    github: "GitHub",
    themeToggle: "切换主题",
    languageLabel: "切换语言",
  },
  hero: {
    logoAlt: "Mion 标志",
    badge: "自托管播客服务器 · GPLv3",
    titleLine1: "在自己的服务器上，",
    titleLine2: "自由收听播客。",
    description:
      "是用 Rust、SvelteKit 和 Docker 构建的自托管播客服务器。订阅管理、舒适播放、离线保存、收听统计，全部在一个简单的环境中完成。",
    startWithDocker: "使用 Docker 开始",
    viewOnGithub: "在 GitHub 查看",
    preview: {
      home: "首页",
      connected: "已连接",
      latestEpisodes: "最新单集",
      playToday: "一起播放今天的单集",
      episode1Title: "用 Rust 制作自托管服务器的设计笔记",
      episode1Meta: "Tech Log FM · 剩余 24 分钟 · 含章节",
      saved: "已保存",
      episode2Title: "离线播放与进度同步的原理",
      episode2Meta: "Audio Craft · 38 分钟 · 未播放",
      playNext: "接下来播放",
      episode3Title: "回顾一年的收听记录",
      episode3Meta: "Daily Notes · 19 分钟 · 已播放",
      done: "已完成",
      summaryTitle: "收听摘要（示例）",
      totalTime: "累计收听时间 · 倍速节省 21.6 小时",
      heatmapCaption: "活动热力图（示意）",
      voiceBoost: "人声增强",
      stopAfterEpisode: "本集结束后停止",
    },
  },
  features: {
    eyebrow: "功能",
    heading: "每天收听所需的功能，恰到好处。",
    description:
      "从发现节目到离线播放、收听回顾，全部集成在一个自托管服务器中。",
    items: [
      {
        title: "发现与订阅",
        description:
          "除了直接输入 RSS 地址订阅，还可以通过按国家、语言筛选的目录和排行榜发现节目。支持分类、标签、收藏与已保存搜索，支持 OPML 导入/导出，并可跨节目关注 Podcasting 2.0 主持人。",
        tags: ["RSS", "排行榜", "OPML", "主持人关注"],
      },
      {
        title: "舒适的播放体验",
        description:
          "支持倍速播放、片头/片尾与广告跳过、恢复时自动回退、章节、可定位的精彩片段（soundbites）、睡眠定时器（包括本集结束后停止）、人声增强、长标题跑马灯滚动和键盘快捷键。",
        tags: ["倍速", "跳过", "章节"],
      },
      {
        title: "队列与播放列表",
        description:
          "把单集加入队列连续播放，并可批量添加到播放列表。支持拖放排序队列与播放列表，并可用基于条件的智能播放列表批量将匹配的单集加入队列。可按节目开启自动加入队列，让新单集直接进入队列。",
        tags: ["连续播放", "智能播放列表", "拖放排序"],
      },
      {
        title: "离线与自动管理",
        description:
          "支持在设备上离线保存单集并同步播放进度。可上传本地音频文件或文件夹，编辑播客与单集的元数据和章节，使用 S3 兼容存储、转写与全文搜索，并依赖定期维护与每日 SQLite 备份。",
        tags: ["Service Worker", "本地音频", "S3", "全文搜索"],
      },
      {
        title: "收听统计与年度回顾",
        description:
          "可视化累计收听时间、活动热力图、最长连续天数、倍速与跳过节省的时间、星期与时段趋势，以及年度“这一年”回顾页面。",
        tags: ["热力图", "年度摘要"],
      },
      {
        title: "多设备与 20 种语言",
        description:
          "提供 OIDC（PKCE S256）SSO、TOTP MFA、一次性 API 密钥、gPodder API v2 同步、内置 MCP 服务器和 OpenAPI 规范，方便连接外部、AI 与移动客户端。支持 20 种界面语言与浅色/深色主题切换。",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "键盘快捷键",
    shortcutsDescription: "在桌面上也能只用键盘完成所有操作。",
    shortcuts: ["播放 / 暂停", "后退 15 秒 / 前进 30 秒", "切换静音", "调整播放速度"],
    languagesTitle: "支持 20 种语言",
    languagesDescription: "可随时在设置中切换显示语言。",
  },
  architecture: {
    eyebrow: "架构",
    heading: "结构简单，便于长期维护。",
    description: "仓库清晰分离了后端、Web 前端与 Docker 配置。",
    details: [
      "轻量高速的 Rust 后端，提供认证（OIDC/MFA）、RSS 获取、转写/全文搜索、S3 兼容存储、gPodder 同步、MCP 服务器和 OpenAPI 规范。",
      "使用 adapter-static 构建的高速 SPA，支持离线保存、随封面联动的主题表现和长标题跑马灯滚动。",
      "发布于 GHCR 的 linux/amd64 与 linux/arm64 多架构 Docker 镜像，可在 Apple Silicon Mac 与 Raspberry Pi 5 上轻量自托管。",
    ],
  },
  quickstart: {
    eyebrow: "快速开始",
    heading: "用 Docker 即刻启动。",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " 已准备好，包含数据库和媒体持久化在内，一条命令即可启动。",
    setupNote:
      "首次访问时会打开创建管理员账户的设置页面，随后即可开始订阅 RSS 源。",
    openRepo: "打开仓库",
    readReadme: "阅读 README",
    composeLabel: "Docker Compose（推荐）",
    localDevLabel: "本地开发（Backend / Web）",
    copy: "复制",
    copied: "已复制",
    copyFailed: "失败",
  },
  sponsor: {
    eyebrow: "支持",
    heading: "支持开发",
    description:
      "Mion 是以 GPLv3 许可证开发的开源项目。如果你喜欢它，可以通过以下平台支持开发。",
    descriptions: [
      "通过 GitHub 进行一次或持续的开发支持。",
      "请开发者喝杯咖啡，任意金额都很感谢。",
      "可在日本国内附上留言发送支持。",
      "查看源码、报告问题或用 Star 支持我们。",
    ],
  },
  footer: {
    license: "GPLv3 许可证",
  },
};

export default zhHans;
