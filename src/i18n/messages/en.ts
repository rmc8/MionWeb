import type { Dictionary } from "./ja";

const en: Dictionary = {
  meta: {
    title: "Mion — Self-Hosted Podcast Server",
    description:
      "A simple, full-featured self-hosted podcast server built with Rust (Laravel for Rust), SvelteKit, and Docker. Supports 11 languages, offline playback, listening stats, OPML, and API key management.",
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
    titleLine1: "Your own server.",
    titleLine2: "Podcasts, played your way.",
    description:
      "is a self-hosted podcast server built with Rust, SvelteKit, and Docker. Manage subscriptions, enjoy smooth playback, save episodes offline, and track your listening stats—all in one simple setup.",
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
    heading: "Everything you need to listen every day, and nothing you don't.",
    description:
      "From discovering shows to offline playback and yearly reviews, it's all integrated into one self-hosted server.",
    items: [
      {
        title: "Discover & subscribe",
        description:
          "Subscribe directly via RSS URL, or find shows through country- and language-filtered directories and rankings. Organize with categories, tags, and favorites, and import/export OPML.",
        tags: ["RSS", "Rankings", "OPML"],
      },
      {
        title: "Comfortable playback",
        description:
          "Variable-speed playback, intro/outro skipping, auto rewind on resume, chapters, sleep timer (including stop after this episode), voice boost, and keyboard shortcuts.",
        tags: ["Speed", "Skip", "Chapters"],
      },
      {
        title: "Queue & playlists",
        description:
          "Stack episodes you want to hear for continuous playback. Add batches to playlists and enable per-podcast \"auto-add new episodes to queue\" to automate your daily listening flow.",
        tags: ["Continuous play", "Auto queue"],
      },
      {
        title: "Offline & automation",
        description:
          "Save episodes offline on your device and sync playback progress. Server-side scheduled maintenance handles feed refreshes, auto-downloads of new episodes, and storage cleanup.",
        tags: ["Service Worker", "Auto-download"],
      },
      {
        title: "Listening stats & year in review",
        description:
          "Visualize cumulative listening time, activity heatmaps, longest streaks, time saved through speed-ups and skips, weekday/time-of-day patterns, and an annual \"Year in Review\" screen.",
        tags: ["Heatmap", "Annual summary"],
      },
      {
        title: "Multi-device & 11 languages",
        description:
          "API key management that shows keys in plain text only once, plus an OpenAPI spec for external and mobile clients. Switch between 11 UI languages (Japanese, English, and more) and light/dark themes.",
        tags: ["API keys", "11 languages", "OpenAPI"],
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
    heading: "A simple structure built to last.",
    description:
      "The repository cleanly separates the backend, web frontend, and Docker configuration.",
    details: [
      "A lightweight, fast Rust backend providing authentication, RSS fetching, downloads, stats, and an OpenAPI spec.",
      "A fast SPA built with adapter-static. Supports offline saving and theme expressions that respond to artwork.",
      "Multi-stage builds and persistent volumes (mion-db / mion-media) make self-hosting straightforward.",
    ],
  },
  quickstart: {
    eyebrow: "Quick Start",
    heading: "Up and running with Docker.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " is included, so you can bring everything up—including persistent database and media—with one command.",
    setupNote:
      "On first visit, a setup screen opens to create an admin account, and you can start subscribing to RSS feeds right away.",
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
      "Mion is an open-source project developed under the GPLv3 license. If you enjoy it, you can support development through the platforms below.",
    descriptions: [
      "Support development through GitHub, one-time or recurring.",
      "Buy the developer a coffee—any amount is appreciated.",
      "Send support with a message from within Japan.",
      "Browse the source code, report issues, or show your support with a star.",
    ],
  },
  footer: {
    license: "GPLv3 License",
  },
};

export default en;
