const ja = {
  meta: {
    title: "Mion — セルフホスト型ポッドキャストサーバー",
    description:
      "Rust (Laravel for Rust)・SvelteKit・Dockerで動くセルフホスト型ポッドキャストサーバー。20言語UI、オフライン再生、スマートプレイリスト、Podcasting 2.0、ローカル音声取り込み、聴取統計、文字起こし・全文検索、S3互換ストレージ、OIDC/MFA、gPodder同期、MCPサーバーに対応。",
  },
  nav: {
    features: "機能",
    architecture: "構成",
    quickstart: "クイックスタート",
    sponsor: "支援",
    github: "GitHub",
    themeToggle: "テーマを切り替え",
    languageLabel: "表示言語を切り替え",
  },
  hero: {
    logoAlt: "Mionロゴ",
    badge: "セルフホスト型ポッドキャストサーバー・GPLv3",
    titleLine1: "自分のサーバーで、",
    titleLine2: "ポッドキャストを自由に聴く。",
    description:
      "は、Rust・SvelteKit・Dockerで作られたセルフホスト型ポッドキャストサーバーです。購読管理、快適な再生、オフライン保存、聴取統計までをひとつのシンプルな環境で完結できます。",
    startWithDocker: "Dockerで始める",
    viewOnGithub: "GitHubで見る",
    preview: {
      home: "ホーム",
      connected: "接続済み",
      latestEpisodes: "新着エピソード",
      playToday: "今日の回をまとめて再生",
      episode1Title: "Rustで作るセルフホストサーバーの設計メモ",
      episode1Meta: "Tech Log FM・残り24分・チャプターあり",
      saved: "保存済",
      episode2Title: "オフライン再生と進捗同期のしくみ",
      episode2Meta: "Audio Craft・38分・未再生",
      playNext: "次に再生",
      episode3Title: "1年の聴取ログを振り返る",
      episode3Meta: "Daily Notes・19分・再生済み",
      done: "完了",
      summaryTitle: "聴取サマリー（例）",
      totalTime: "累計聴取時間・倍速節約21.6h",
      heatmapCaption: "アクティビティヒートマップ（イメージ）",
      voiceBoost: "声ブースト",
      stopAfterEpisode: "この回で停止",
    },
  },
  features: {
    eyebrow: "機能",
    heading: "毎日聴くために必要な機能を過不足なく。",
    description:
      "番組の発見からオフライン再生、聴取の振り返りまで、ひとつのセルフホストサーバーに統合されています。",
    items: [
      {
        title: "探す・購読する",
        description:
          "RSS URLの直接登録に加え、国・言語別のディレクトリ検索やランキングから番組を探せます。カテゴリー・タグ・お気に入り・保存済み検索で整理でき、OPMLの入出力とPodcasting 2.0出演者の番組横断フォローにも対応します。",
        tags: ["RSS", "ランキング", "OPML", "出演者フォロー"],
      },
      {
        title: "快適な再生体験",
        description:
          "倍速再生、イントロ・アウトロや広告のスキップ、再開時の自動巻き戻し、チャプター、シーク可能なサウンドバイト、スリープタイマー（この回で停止）、声ブースト、長いタイトルの自動スクロール、キーボードショートカットに対応します。",
        tags: ["倍速", "スキップ", "チャプター"],
      },
      {
        title: "キュー&プレイリスト",
        description:
          "聴きたい回をスタックして連続再生。プレイリストへのまとめ追加、キューとプレイリストのドラッグ＆ドロップ並べ替え、条件ビルダー型スマートプレイリストからの一括キュー追加に対応します。番組ごとの「新着を自動でキューに追加」設定で毎日の聴取フローを自動化できます。",
        tags: ["連続再生", "スマートプレイリスト", "ドラッグ＆ドロップ"],
      },
      {
        title: "オフライン&自動管理",
        description:
          "端末へのオフライン保存と再生進捗の同期に加え、ローカル音声のアップロード・フォルダ取り込み、番組・エピソードのメタデータとチャプター編集に対応します。S3互換ストレージ、文字起こし・全文検索、定期的なメンテナンスと日次SQLiteバックアップも利用できます。",
        tags: ["Service Worker", "ローカル音声", "S3", "全文検索"],
      },
      {
        title: "聴取統計&1年の振り返り",
        description:
          "累計聴取時間、アクティビティヒートマップ、最長連続日数、倍速・スキップによる節約時間、曜日・時間帯の傾向、年次の「1年の振り返り」画面で記録を確認できます。",
        tags: ["ヒートマップ", "年次サマリー"],
      },
      {
        title: "マルチデバイス&20言語",
        description:
          "OIDC（PKCE S256）SSO、TOTP二要素認証、APIキー管理、gPodder API v2同期、内蔵MCPサーバー、OpenAPI仕様を備え、外部アプリやAIクライアントと連携できます。20言語UIとライト／ダークテーマも切り替え可能です。",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "キーボードショートカット",
    shortcutsDescription: "デスクトップでの操作も手元だけで完結します。",
    shortcuts: ["再生・一時停止", "-15秒/+30秒シーク", "ミュート切替", "再生速度の調整"],
    languagesTitle: "20言語に対応",
    languagesDescription: "設定画面からいつでも表示言語を切り替えられます。",
  },
  architecture: {
    eyebrow: "構成",
    heading: "シンプルな構成で長く運用しやすく。",
    description:
      "バックエンド・Webフロントエンド・Docker設定を分かりやすく分離したリポジトリ構成です。",
    details: [
      "軽量・高速なRustバックエンド。認証（OIDC/MFA）、RSS取得、文字起こし・全文検索、S3互換ストレージ、gPodder同期、MCPサーバー、OpenAPI仕様を備えます。",
      "adapter-staticでビルドされる高速SPA。オフライン保存、アートワーク連動テーマ、長いタイトルのマーキー表示に対応します。",
      "GHCRに公開しているlinux/amd64・linux/arm64のマルチアーキテクチャDockerイメージで、Apple Silicon MacやRaspberry Pi 5でも軽く動きます。",
    ],
  },
  quickstart: {
    eyebrow: "クイックスタート",
    heading: "Dockerですぐに起動。",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      "が用意されているため、データベースとメディアの永続化を含めてワンコマンドで立ち上げられます。",
    setupNote:
      "起動時はAPP_KEY（base64:32バイト）とTZ（例: UTC、Asia/Tokyo）を設定してください。バインドマウント時はUID/GID 1000:1000の書き込み権限が必要です。定期RSS取得・自動ダウンロード・整理はmion-server内蔵スケジューラが実行します。",
    openRepo: "リポジトリを開く",
    readReadme: "READMEを読む",
    composeLabel: "Docker Compose（推奨）",
    localDevLabel: "ローカル開発（Backend / Web）",
    copy: "コピー",
    copied: "コピー済み",
    copyFailed: "失敗",
  },
  sponsor: {
    eyebrow: "支援",
    heading: "開発を支援する",
    description:
      "MionはGPLv3ライセンスで開発しているオープンソースプロジェクトです。気に入っていただけたら、以下のリンクから開発を支援できます。",
    descriptions: [
      "GitHubを通じて継続的または単発で開発を支援できます。",
      "コーヒー1杯分から気軽に開発を応援できます。",
      "日本国内からメッセージと一緒に支援を送れます。",
      "ソースコードの閲覧、Issueの報告、Starでの応援はこちらから。",
    ],
  },
  footer: {
    license: "GPLv3 License",
  },
};

export type Dictionary = typeof ja;
export default ja;
