import type { Dictionary } from "./ja";

const en: Dictionary = {
  meta: {
    title: "Mion — Self-Hosted Podcast Server",
    description:
      "A self-hosted podcast server built with Rust (Laravel for Rust), SvelteKit, and Docker. Supports 11 languages, offline playback, listening stats, transcription & full-text search, S3-compatible storage, OIDC/MFA, gPodder sync, and a built-in MCP server.",
  },
  nav: {
    features: "Features",
    architecture: "Architecture",
    quickstart: "Quick Start",
    sponsor: "Sponsor",
    github: "GitHub",
    themeToggle: "Toggle theme",
    languageLabel: "Change language",
  },
  hero: {
    logoAlt: "Mion logo",
    badge: "Self-Hosted Podcast Server · GPLv3",
    titleLine1: "Your own server",
    titleLine2: "Your podcasts, your setup",
    description:
      "is a self-hosted podcast server built with Rust, SvelteKit, and Docker. It handles subscriptions, playback, offline downloads, and listening stats in one place.",
    startWithDocker: "Start with Docker",
    viewOnGithub: "View on GitHub",
    preview: {
      home: "Home",
      connected: "Connected",
      latestEpisodes: "Latest episodes",
      playToday: "Play today's queue",
      episode1Title: "Design notes for a self-hosted server in Rust",
      episode1Meta: "Tech Log FM · 24 min left · Chapters",
      saved: "Saved",
      episode2Title: "How offline playback and progress sync work",
      episode2Meta: "Audio Craft · 38 min · Unplayed",
      playNext: "Play next",
      episode3Title: "Looking back at a year of listening",
      episode3Meta: "Daily Notes · 19 min · Played",
      done: "Done",
      summaryTitle: "Listening summary (sample)",
      totalTime: "Total listening time · 21.6h saved at higher speed",
      heatmapCaption: "Activity heatmap (illustrative)",
      voiceBoost: "Voice boost",
      stopAfterEpisode: "Stop after this episode",
    },
  },
  features: {
    eyebrow: "Features",
    heading: "Everything you need to listen every day",
    description:
      "Discovery, offline playback, and listening stats run on one self-hosted server.",
    items: [
      {
        title: "Discover & subscribe",
        description:
          "Subscribe directly via RSS URL, or find shows through country- and language-filtered directories and rankings. Organize with categories, tags, favorites, and saved searches, and import/export OPML.",
        tags: ["RSS", "Rankings", "OPML", "Saved searches"],
      },
      {
        title: "Playback controls",
        description:
          "Variable-speed playback, intro/outro and ad skipping, auto rewind on resume, chapters, sleep timer (including stop after this episode), voice boost, marquee scrolling for long titles, and keyboard shortcuts.",
        tags: ["Speed", "Skip", "Chapters"],
      },
      {
        title: "Queue & playlists",
        description:
          "Queue the episodes you want to hear for continuous playback. Add batches to playlists, or turn on \"auto-add new episodes to queue\" for a show so new episodes arrive in your queue.",
        tags: ["Continuous play", "Auto queue"],
      },
      {
        title: "Offline & automation",
        description:
          "Save episodes offline on your device and sync playback progress, with optional S3-compatible storage plus transcription and full-text search. Scheduled maintenance handles feed refreshes, auto-downloads, and storage cleanup.",
        tags: ["Service Worker", "S3", "Full-text search"],
      },
      {
        title: "Listening stats & year in review",
        description:
          "See total listening time, activity heatmaps, longest streaks, time saved by speed and skipping, weekday and time-of-day patterns, and a Year in Review screen.",
        tags: ["Heatmap", "Annual summary"],
      },
      {
        title: "Multi-device & 11 languages",
        description:
          "OIDC (PKCE S256) SSO, TOTP MFA, one-time API keys, gPodder API v2 sync, a built-in MCP server, and an OpenAPI spec connect external, AI, and mobile clients. Switch between 11 UI languages and light/dark themes.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Keyboard shortcuts",
    shortcutsDescription: "Control everything from the keyboard on desktop.",
    shortcuts: ["Play / pause", "Seek -15s / +30s", "Toggle mute", "Adjust playback speed"],
    languagesTitle: "Available in 11 languages",
    languagesDescription: "Switch the display language at any time in Settings.",
  },
  architecture: {
    eyebrow: "Architecture",
    heading: "Simple to run and maintain",
    description:
      "Backend, web frontend, and Docker files live in separate directories.",
    details: [
      "Rust backend handling auth (OIDC/MFA), RSS fetching, transcription, full-text search, S3-compatible storage, gPodder sync, an MCP server, and OpenAPI.",
      "Static SPA built with adapter-static, with offline saving, artwork-tinted themes, and marquee scrolling for long titles.",
      "Multi-arch linux/amd64 and linux/arm64 Docker images on GHCR, light enough for Apple Silicon Macs and Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Quick Start",
    heading: "Up and running with Docker",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " is included, so one command starts everything, including persistent database and media.",
    setupNote:
      "Set APP_KEY (base64: 32 random bytes) and TZ (for example Asia/Tokyo) before first boot. If you use bind mounts, make them writable by UID/GID 1000:1000. RSS refreshes, auto-downloads, and cleanup run automatically via the built-in scheduler.",
    openRepo: "Open repository",
    readReadme: "Read README",
    composeLabel: "Docker Compose (recommended)",
    localDevLabel: "Local development (Backend / Web)",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Failed",
  },
  sponsor: {
    eyebrow: "Sponsor",
    heading: "Support development",
    description:
      "Mion is an open-source project under the GPLv3 license. If you find it useful, you can support development through the platforms below.",
    descriptions: [
      "Support development through GitHub, one-time or recurring.",
      "Buy the developer a coffee. Any amount is appreciated.",
      "Send support with a message from within Japan.",
      "Browse the source code, report issues, or show your support with a star.",
    ],
  },
  footer: {
    license: "GPLv3 License",
  },
};

export default en;
