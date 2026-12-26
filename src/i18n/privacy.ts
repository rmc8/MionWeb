import type { MobileLocale } from "./mobile";

export interface PrivacySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PrivacyCopy {
  meta: {
    title: string;
    description: string;
  };
  navLabel: string;
  eyebrow: string;
  heading: string;
  updatedLabel: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
  contact: {
    heading: string;
    paragraphs: string[];
    linkLabel: string;
  };
  backToMobile: string;
}

const ja: PrivacyCopy = {
  meta: {
    title: "プライバシーポリシー — Mion for Android",
    description:
      "Mion for Android のプライバシーポリシー。広告・アクセス解析はなく、データは端末内に保存されます。外部通信は番組の取得、ディレクトリ検索、任意で設定したサーバーとの同期に限られます。",
  },
  navLabel: "プライバシー",
  eyebrow: "Mion for Android",
  heading: "プライバシーポリシー",
  updatedLabel: "最終更新日",
  updated: "2026年12月26日",
  intro:
    "本ポリシーは Android アプリ「Mion」（パッケージ名: com.rmc8.android.mion。以下「本アプリ」）における利用者のデータの取り扱いを説明するものです。本アプリは開発者（K / rmc-8）が公開しているオープンソース（MPL-2.0）のアプリで、ローカルファーストを前提に設計されています。",
  sections: [
    {
      heading: "概要",
      bullets: [
        "本アプリは広告、アクセス解析、クラッシュ解析、トラッキング SDK を含みません。",
        "アカウント登録は不要で、端末単体で利用できます。",
        "購読、再生位置、履歴、統計、設定などのデータは端末内に保存されます。",
        "データが端末外に送信されるのは、ポッドキャストの取得、ディレクトリ検索、利用者が任意で設定した同期先を使う場合だけです。",
      ],
    },
    {
      heading: "端末内に保存するデータ",
      paragraphs: [
        "本アプリはアプリ専用ストレージの SQLite データベースとファイルに次の情報を保存します。",
      ],
      bullets: [
        "購読中の番組、エピソード情報、再生位置、再生履歴、聴取ログ、統計",
        "キュー、プレイリスト、ブックマーク、お気に入り、タグ、フォルダ",
        "ダウンロード済みの音声・動画ファイル、カバーアート",
        "設定（テーマ、再生速度、スキップ秒数など）と、任意で入力した接続情報（サーバー URL、API キー、gPodder の認証情報、カスタムヘッダー、プロキシ、User-Agent）",
        "利用者が書き出した SQLite バックアップや OPML ファイル（保存先は利用者が選択）",
        "未送信のオフライン操作キュー（購読解除、既読化、ブックマーク、キュー操作など）",
      ],
    },
    {
      heading: "送信する情報と利用目的",
      paragraphs: [
        "本アプリは、利用者が用意したサーバー（セルフホストの Mion サーバーや gPodder サーバーなど）と通信するクライアントアプリです。Google Play の「データ セーフティ」で申告しているとおり、次の情報を利用者が指定したサーバーへ送信し、本アプリの機能を提供するために使います。",
        "開発者（K / rmc-8）は、これらの情報を独自のサーバーで収集・保持しません。送信先は利用者が設定したサーバーと、上記の外部サービス（Apple Podcasts など）に限られます。",
      ],
      bullets: [
        "ユーザー ID・認証情報（API キー、gPodder のユーザー名とパスワードなど）: 指定したサーバーへの接続とアカウントの識別に使います。",
        "アプリのアクティビティ（再生履歴、再生位置、キュー、ブックマーク、検索キーワードなど）: 再生状態の同期、視聴履歴の表示、番組やライブラリの検索など、本アプリの機能を提供するために送信・保存します。",
        "サーバーバックアップ（任意）: 設定画面からバックアップ復元を実行したときだけ、利用者が選択した SQLite バックアップファイルを指定した Mion サーバーへアップロードします。",
      ],
    },
    {
      heading: "生体認証ロック",
      paragraphs: [
        "生体認証ロックを有効にした場合、認証は Android の BiometricPrompt を通じて OS が行います。本アプリが指紋や顔のデータを読み取ったり保存したりすることはありません。",
      ],
    },
    {
      heading: "ネットワーク通信",
      paragraphs: ["本アプリは次の目的でのみネットワークに接続します。"],
      bullets: [
        "RSS フィードと音声配信: 番組の更新、エピソードのストリーミング再生、ダウンロード、カバーアートの取得のため、ポッドキャスト配信元のサーバーに直接接続します。",
        "Apple Podcasts ディレクトリ: 「探す」の検索とランキングは Apple Podcasts Search API（itunes.apple.com）を利用します。検索キーワード、国・地域、言語が Apple に送信されます。Apple によるデータの取り扱いは Apple のプライバシーポリシーに従います。",
        "Mion サーバー（任意）: 設定した場合、購読・再生位置・キュー・プレイリスト・ブックマークなどの同期や、サーバーが生成したトランスクリプトの表示、ライブラリ検索、質問応答、サーバーバックアップの復元のため、指定したサーバーと通信します。認証には利用者が発行またはペアリングコードで交換した API キーを使います。",
        "gPodder サーバー（任意）: 設定した場合、購読と再生位置を指定したサーバーと同期します。認証情報は端末内に保存されます。",
        "LAN 内のサーバー検索（任意）: 「Mion サーバーを探す」を実行したときだけ、mDNS で LAN 内のサーバーを検出します。",
        "Google Cast とコードスキャナー: Chromecast への出力には Google Cast SDK を、QR ペアリングの読み取りには Google Play サービスのコードスキャナーを使用します。カメラは QR コードの読み取り時にのみ使われます。これらのコンポーネントは Google のプライバシーポリシーに従って動作します。",
        "Android のバックアップ: 端末のバックアップが有効な場合、Android のバックアップ機能によりアプリデータ（データベース、設定など）が端末外に保存されることがあります。この動作は端末の設定で無効にできます。",
      ],
    },
    {
      heading: "外部コンテンツ（ポッドキャスト配信元）",
      paragraphs: [
        "ポッドキャストの音声ファイル、動画ファイル、RSS フィード、カバーアートは、各番組の配信元サーバーから直接取得します。配信元での情報の取り扱いには、それぞれの配信元のプライバシーポリシーが適用されます。",
      ],
    },
    {
      heading: "アプリが要求する権限",
      bullets: [
        "インターネット: RSS の取得、配信の再生・ダウンロード、ディレクトリ検索、任意のサーバー同期",
        "フォアグラウンド サービス（メディア再生）: バックグラウンドでの再生継続",
        "通知: 再生コントロール、ダウンロード完了、新着エピソードのお知らせ",
        "Bluetooth: イヤホンや車載機器の再生コントロール",
      ],
    },
    {
      heading: "第三者への提供と販売",
      paragraphs: [
        "本アプリは利用者のデータを販売せず、広告配信事業者やアクセス解析サービスなどの第三者へ共有・提供しません。開発者が独自のサーバーで利用者のデータを収集・保存することもありません。通信は上記の接続先に対してのみ行われます。",
      ],
    },
    {
      heading: "課金・決済",
      paragraphs: [
        "本アプリは現在、アプリ内課金や寄付機能を提供していません。将来これらを追加する場合、決済は Google Play の課金システムを通じて行われ、開発者がクレジットカード番号などの決済情報を直接取得・保持することはありません。",
      ],
    },
    {
      heading: "セキュリティ",
      paragraphs: [
        "通信には HTTPS を使用し、Android のセキュリティ設定により暗号化されていない HTTP 接続はブロックされます。自己署名証明書の許可やカスタムヘッダーは、利用者が明示的に有効にした場合だけ適用されます。ダウンロードとデータベースはアプリ専用ストレージに保存されます。ただし、どのような方法でも絶対的な安全を保証することはできません。",
      ],
    },
    {
      heading: "データの保持と削除",
      paragraphs: [
        "端末内のデータはアプリ内で購読解除やダウンロード削除を行うか、アプリをアンインストールすることで削除されます。Mion サーバーや gPodder サーバーに同期したデータは、そのサーバーの管理者（通常は利用者自身）が管理し、サーバーの設定に従って保持・削除されます。",
      ],
    },
    {
      heading: "子どものプライバシー",
      paragraphs: [
        "本アプリは 13 歳未満の子どもを対象としていません。開発者が子どもの個人情報を収集することはありません。",
      ],
    },
    {
      heading: "ポリシーの変更",
      paragraphs: [
        "本ポリシーを変更する場合は、更新後の内容と最終更新日をこのページに掲載します。",
      ],
    },
  ],
  contact: {
    heading: "お問い合わせ",
    paragraphs: [
      "本ポリシーや本アプリのデータの取り扱いについての質問は、開発者（K / rmc-8）の GitHub リポジトリの Issue からご連絡ください。",
    ],
    linkLabel: "GitHub で Issue を開く",
  },
  backToMobile: "Mobile ページに戻る",
};

const en: PrivacyCopy = {
  meta: {
    title: "Privacy Policy — Mion for Android",
    description:
      "Privacy policy for Mion for Android. No ads or analytics. Data stays on your device; network traffic is limited to fetching shows, directory search, and sync with servers you configure.",
  },
  navLabel: "Privacy",
  eyebrow: "Mion for Android",
  heading: "Privacy Policy",
  updatedLabel: "Last updated",
  updated: "December 26, 2026",
  intro:
    "This policy explains how the Android app Mion (package name: com.rmc8.android.mion, the “app”) handles your data. The app is open source (MPL-2.0), published by the developer (K / rmc-8), and built local-first.",
  sections: [
    {
      heading: "Overview",
      bullets: [
        "The app contains no ads, analytics, crash reporting, or tracking SDKs.",
        "No account is required, and the app works on its own.",
        "Subscriptions, playback progress, history, stats, and settings are stored on your device.",
        "Data leaves your device only to fetch podcasts, search the directory, or sync with a server you configure yourself.",
      ],
    },
    {
      heading: "Data stored on your device",
      paragraphs: [
        "The app stores the following information in its app-private SQLite database and files:",
      ],
      bullets: [
        "Subscribed shows, episode metadata, playback progress, playback history, listening logs, and stats",
        "Queue, playlists, bookmarks, favorites, tags, and folders",
        "Downloaded audio and video files and cover art",
        "Settings (theme, playback speed, skip intervals, and similar preferences) and optional connection details you enter (server URL, API key, gPodder credentials, custom headers, proxy, User-Agent)",
        "SQLite backups and OPML files you export (saved to the location you choose)",
        "Unsent offline action queue (unsubscribes, played marks, bookmarks, queue changes, and similar)",
      ],
    },
    {
      heading: "Information sent and how it is used",
      paragraphs: [
        "Mion is a client app that talks to servers you provide, such as a self-hosted Mion server or a gPodder server. As declared in Google Play's Data safety section, the app sends the following information to the server you configure and uses it only to provide the app's features.",
        "The developer (K / rmc-8) does not collect or keep this information on a developer-run server. Destinations are limited to servers you configure and the external services described above, such as Apple Podcasts.",
      ],
      bullets: [
        "User ID and credentials (API key, gPodder username and password, and similar): used to connect to the server you specify and identify your account.",
        "App activity (playback history, playback position, queue, bookmarks, search terms, and similar): sent to and stored on the server you specify to sync playback state, show listening history, and search shows or your library.",
        "Server backup (optional): only when you run a backup restore from Settings, the SQLite backup file you select is uploaded to the Mion server you configured.",
      ],
    },
    {
      heading: "Biometric app lock",
      paragraphs: [
        "If you enable the biometric lock, Android authenticates you through BiometricPrompt. The app never reads or stores fingerprint or face data.",
      ],
    },
    {
      heading: "Network requests",
      paragraphs: ["The app connects to the network only for the following purposes:"],
      bullets: [
        "RSS feeds and audio delivery: connects directly to podcast publishers to refresh shows, stream or download episodes, and load cover art.",
        "Apple Podcasts directory: Discover search and charts use the Apple Podcasts Search API (itunes.apple.com). Your search terms, country, and language are sent to Apple, which handles that data under its own privacy policy.",
        "Mion server (optional): if you configure one, the app talks to that server to sync subscriptions, playback progress, queue, playlists, bookmarks, and related state, load server-generated transcripts, library search, and Q&A, and restore server backups. Authentication uses an API key you issue or exchange from a pairing code.",
        "gPodder server (optional): if you configure one, subscriptions and playback progress are synced with that server. Credentials are stored on device.",
        "LAN server discovery (optional): only when you run “Find Mion on LAN”, the app uses mDNS to discover servers on your local network.",
        "Google Cast and code scanner: casting uses the Google Cast SDK, and QR pairing uses the code scanner from Google Play services. The camera is used only while scanning a QR code. These components operate under Google's privacy policy.",
        "Android backup: if device backup is enabled, Android's backup feature may store app data (databases, settings, and similar) outside the device. You can turn this off in system settings.",
      ],
    },
    {
      heading: "External content (podcast publishers)",
      paragraphs: [
        "Podcast audio and video files, RSS feeds, and cover art are fetched directly from each publisher's servers. The publisher's own privacy policy applies to how it handles data.",
      ],
    },
    {
      heading: "Permissions the app requests",
      bullets: [
        "Internet: fetching RSS feeds, streaming and downloading episodes, directory search, and optional server sync",
        "Foreground service (media playback): continuing playback in the background",
        "Notifications: playback controls, download completion, and new episode alerts",
        "Bluetooth: playback controls from headphones and car receivers",
      ],
    },
    {
      heading: "Sharing and sale",
      paragraphs: [
        "The app does not sell your data or share it with third parties such as advertising networks or analytics services. The developer does not collect or store your data on a server of their own. Network traffic goes only to the destinations described above.",
      ],
    },
    {
      heading: "In-app purchases and payments",
      paragraphs: [
        "The app currently offers no in-app purchases or tipping. If these are added later, payments will go through Google Play's billing system, and the developer will not directly receive or keep payment details such as credit card numbers.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "Network traffic uses HTTPS, and Android's security settings block unencrypted HTTP connections. Allowing self-signed certificates and custom headers applies only when you explicitly enable them. Downloads and databases are stored in app-private storage. No method of security is completely safe.",
      ],
    },
    {
      heading: "Retention and deletion",
      paragraphs: [
        "Data on your device is removed when you unsubscribe, delete downloads, or clear data in the app, or when you uninstall the app. Data synced to a Mion or gPodder server is controlled by that server's operator (usually yourself) and retained or deleted according to that server's configuration.",
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: [
        "The app is not directed to children under 13. The developer does not collect personal information from children.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If this policy changes, the updated text and last updated date will be posted on this page.",
      ],
    },
  ],
  contact: {
    heading: "Contact",
    paragraphs: [
      "For questions about this policy or how the app handles data, open an issue in the developer's (K / rmc-8) GitHub repository.",
    ],
    linkLabel: "Open an issue on GitHub",
  },
  backToMobile: "Back to Mobile",
};

export const privacyCopy: Record<MobileLocale, PrivacyCopy> = { ja, en };
