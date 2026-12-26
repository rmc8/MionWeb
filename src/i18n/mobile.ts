import type { Locale } from "@/i18n";

export type MobileLocale = Extract<Locale, "en" | "ja">;

export const mobileLocales: MobileLocale[] = ["en", "ja"];

export function isMobileLocale(locale: Locale): locale is MobileLocale {
  return (mobileLocales as Locale[]).includes(locale);
}

const ja = {
  meta: {
    title: "Mion for Android — ポッドキャストプレイヤー",
    description:
      "Mion for Android は、オープンソースの Android 向けポッドキャストプレイヤーです。端末単体で購読・再生・オフライン保存・聴取統計まで使え、Mion サーバーや gPodder と同期することもできます。",
  },
  navLabel: "Mobile",
  mobileCta: "Android 版 Mion",
  hero: {
    titleLine1: "ポッドキャストを、",
    titleLine2: "端末で完結。",
    description:
      "は、サーバーなしでも使える Android 向けのポッドキャストプレイヤーです。購読・再生・オフライン保存・聴取統計を端末内で完結でき、Mion サーバーを用意すれば、購読や再生位置を Web やほかの端末と同期できます。",
    viewOnGithub: "GitHub で見る",
    seeScreenshots: "スクリーンショットを見る",
    facts: [
      { label: "対応 OS", value: "Android 8.0 以降" },
      { label: "実装", value: "Kotlin Multiplatform / Jetpack Compose" },
      { label: "ライセンス", value: "MPL-2.0" },
    ],
  },
  screenshots: {
    heading: "実際の画面",
    description:
      "ダークテーマの実機スクリーンショットです。タップすると拡大表示できます。",
    items: [
      { title: "新着エピソード", alt: "新着エピソードの一覧画面" },
      { title: "番組一覧", alt: "購読中の番組を並べた画面" },
      { title: "番組詳細", alt: "番組のエピソード一覧画面" },
      { title: "プレイヤー", alt: "再生中のプレイヤー画面" },
      { title: "聴取統計", alt: "聴取統計のダッシュボード画面" },
      { title: "設定", alt: "設定画面" },
    ],
  },
  features: {
    heading: "毎日聴くための機能を、端末に。",
    description:
      "番組の発見から再生、オフライン保存、聴取統計、サーバー同期までをひとつのアプリで完結できます。",
    items: [
      {
        title: "端末単体で使え、Mion とは任意で同期",
        description:
          "購読・再生位置・キュー・プレイリスト・ブックマークは端末内の SQLite に保存します。Mion サーバーの REST API と gPodder API v2 のどちらにも対応し、Web やほかの端末と状態を揃えられます。オフライン中の操作は SQLite の送信待ちキューに保存し、接続復帰時に順序どおり送信。SSE で他の端末からの更新もリアルタイムに受け取ります。",
      },
      {
        title: "番組を探して購読する",
        description:
          "Apple Podcasts の検索と国別・ジャンル別ランキング、RSS URL の直接登録、OPML のインポート／エクスポートに対応します。ほかのアプリから共有された URL や、クリップボードにある RSS URL から追加することもできます。",
      },
      {
        title: "Android らしい再生体験",
        description:
          "Media3 によるバックグラウンド再生、ロック画面と通知の再生コントロール、倍速再生、無音スキップ、ボリュームブースト、再開時の巻き戻し、スリープタイマー、Bluetooth 接続に連動した自動再生／一時停止に対応します。動画エピソードのピクチャーインピクチャー（PiP）と Chromecast 出力も利用できます。",
      },
      {
        title: "オフライン保存とキュー",
        description:
          "エピソードをダウンロードして機内モードでも再生できます。Wi-Fi 限定の自動ダウンロード、再生済みの自動削除、キューとプレイリストの管理、タイムスタンプ付きブックマーク、ローカル音声の取り込みに対応します。",
      },
      {
        title: "聴取統計",
        description:
          "累計聴取時間、12 週間のアクティビティヒートマップ、連続日数、番組ランキング、時間帯・曜日別の傾向、倍速とスキップによる節約時間を端末内で集計します。",
      },
      {
        title: "Mion サーバーと組み合わせる",
        description:
          "ワンタイムコード付き QR ペアリングと LAN 内のサーバー検出、Mion サーバーが生成したトランスクリプトの表示、ライブラリ検索と質問応答、Mion サーバーの SQLite バックアップ復元、生体認証ロック、ホーム画面ウィジェットとクイック設定タイル、SQLite／OPML バックアップに対応します。",
      },
    ],
  },
  privacyTeaser: {
    title: "プライバシーは端末の中に。",
    description:
      "広告・アクセス解析・トラッキングはありません。データは端末内に保存され、外部への通信は番組の取得、ディレクトリ検索、利用者が設定したサーバーとの同期に限られます。",
    link: "プライバシーポリシーを読む",
  },
  get: {
    heading: "オープンソースで公開中",
    description:
      "バージョン 0.2.1 を公開中。ソースコード、リリースビルド、Issue は GitHub で公開しています。ライセンスは MPL-2.0 です。",
    github: "GitHub リポジトリ",
    releases: "リリースをダウンロード",
  },
};

export type MobileCopy = typeof ja;

const en: MobileCopy = {
  meta: {
    title: "Mion for Android — Podcast Player",
    description:
      "Mion for Android is a local-first, open-source podcast player. Subscribe, play, download, and track listening stats entirely on device, with optional sync to a Mion server or gPodder.",
  },
  navLabel: "Mobile",
  mobileCta: "Mion for Android",
  hero: {
    titleLine1: "Podcasts that live",
    titleLine2: "on your device.",
    description:
      "is a local-first podcast player for Android that works without a server. Subscribe, listen, download episodes, and review listening stats on device, then optionally sync with a Mion server or gPodder.",
    viewOnGithub: "View on GitHub",
    seeScreenshots: "See screenshots",
    facts: [
      { label: "OS support", value: "Android 8.0+" },
      { label: "Built with", value: "Kotlin Multiplatform / Jetpack Compose" },
      { label: "License", value: "MPL-2.0" },
    ],
  },
  screenshots: {
    heading: "The app in use",
    description:
      "Real device screenshots in the dark theme. Click any image to enlarge.",
    items: [
      { title: "New episodes", alt: "List of new episodes" },
      { title: "Shows", alt: "Grid of subscribed shows" },
      { title: "Show detail", alt: "Show page with its episodes" },
      { title: "Player", alt: "Now playing screen" },
      { title: "Stats", alt: "Listening statistics dashboard" },
      { title: "Settings", alt: "Settings screen" },
    ],
  },
  features: {
    heading: "Everything for daily listening",
    description:
      "Discover shows, play and download episodes, review stats, and sync with a server — all from one app.",
    items: [
      {
        title: "Standalone first, optional Mion sync",
        description:
          "Subscriptions, playback progress, queue, playlists, and bookmarks are stored in on-device SQLite. Connect a Mion server over its REST API, or any gPodder API v2 server, to keep state in sync with the web app and other devices. Offline changes queue in on-device SQLite and replay in order once connected; SSE picks up changes from other devices in real time.",
      },
      {
        title: "Discover and subscribe",
        description:
          "Apple Podcasts search and top charts by country and genre, direct RSS URL subscriptions, and OPML import and export. You can also add a show from a shared link or an RSS URL in your clipboard.",
      },
      {
        title: "Playback built for Android",
        description:
          "Background playback with Media3, lock screen and notification controls, variable speed, skip silence, volume boost, rewind on resume, a sleep timer, and auto play or pause with Bluetooth headsets. Video episodes support picture-in-picture and Chromecast output.",
      },
      {
        title: "Offline downloads and queue",
        description:
          "Download episodes for airplane mode, auto-download over Wi-Fi only, auto-delete played episodes, manage the queue and playlists, add timestamped bookmarks, and import local audio files.",
      },
      {
        title: "Listening stats",
        description:
          "Total listening time, a 12-week activity heatmap, streaks, top shows, by-hour and by-weekday patterns, and time saved by speed and skipping, all computed on device.",
      },
      {
        title: "Better with a Mion server",
        description:
          "QR pairing with one-time pairing codes and LAN server discovery, server-generated transcripts, library search and Q&A, Mion server SQLite backup restore, a biometric app lock, a home screen widget and quick settings tile, and SQLite and OPML backups.",
      },
    ],
  },
  privacyTeaser: {
    title: "Privacy stays on your device.",
    description:
      "No ads, analytics, or tracking. Your data is stored on your device; network traffic is limited to fetching shows, directory search, and syncing with servers you configure.",
    link: "Read the privacy policy",
  },
  get: {
    heading: "Open source on GitHub",
    description:
      "Version 0.2.1 is available. Source code, release builds, and issues live on GitHub. Licensed under MPL-2.0.",
    github: "GitHub repository",
    releases: "Download releases",
  },
};

export const mobileCopy: Record<MobileLocale, MobileCopy> = { ja, en };
