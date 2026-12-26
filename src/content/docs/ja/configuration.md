---
title: 設定
description: 環境変数、OIDC/MFA認証、S3互換ストレージ、文字起こし・セマンティック検索の設定。
section: ガイド
order: 3
---

動作は環境変数とアプリ内のサーバー設定で変えます。

## 主な環境変数

- `APP_KEY`: ランダムな32バイト鍵（`base64:...`形式）。未設定時は初回起動時に自動生成され、`<DATA_DIR>/db/app_key`へ保存されます。保存されたサーバーシークレット（APIキー、VAPID秘密鍵、Webhookシークレット、SMTPパスワード）の`enc:v1:`（Encrypt-then-MAC）暗号化にも使われます。既存の平文値も引き続き読み込めます。
- `TZ`: タイムゾーン（例: `UTC`、`Asia/Tokyo`）。
- `SERVER_HOST`: バインドアドレス（Dockerイメージのデフォルトは`0.0.0.0`）。
- `SERVER_PORT`: 待受ポート（Dockerイメージのデフォルトは`8000`）。
- `APP_URL`: 公開URL（例: `https://mion.example.com`）。
- `DATABASE_URL`: SQLite接続文字列（Docker内デフォルトは`/app/data/db/mion.sqlite`）。
- `POLL_INTERVAL_SECONDS`: 内蔵メンテナンススケジューラのフォールバック実行間隔（最小`60`秒）。通常は設定画面の`refresh_interval_minutes`（15〜1440分）が再起動なしで反映され、`0`のときに本値が使われます。
- `MAX_PARALLEL_DOWNLOADS`: 同時に実行するエピソードダウンロードの上限（既定`2`）。上限に達すると追加のダウンロードは空きを待ち、ディスクの空き容量が不足する場合は`507 INSUFFICIENT_STORAGE`で拒否します。
- `MEDIA_PROXY_ENABLED` / `MEDIA_PROXY_REFERER` / `MEDIA_PROXY_TIMEOUT_SECONDS`: 未ダウンロードのエピソード音声をMion経由でプロキシ配信します（既定`true`／空／`30`）。`/media/episodes/{id}`は`Range`／`HEAD`／`If-Range`透過、SSRF・DNS検証、リダイレクト検証、タイムアウトを適用し、`MEDIA_PROXY_REFERER`で上流へ送る`Referer`を任意指定できます。`MEDIA_PROXY_ENABLED=false`で従来の302リダイレクトに戻ります。
- `AUDIO_TRANSCODE_ENABLED` / `FFMPEG_BINARY` / `AUDIO_TRANSCODE_CACHE_ENABLED`: ffmpegによるオンデマンド音声トランスコード（既定`false`／`ffmpeg`／`true`）。`smooth`（32 kHz/48 kbps モノラル）、`standard`（44.1 kHz/96 kbps）、`high`（44.1 kHz/128 kbps）のMP3プリセットを提供します。`ffmpeg`は同梱しないため、有効化前に別途導入してください。
- `AUDIO_CUT_ENABLED`: `FFMPEG_BINARY`を使った任意の広告カット再配信ジョブ（既定`false`）。`POST /api/v1/episodes/{id}/cut`でキャッシュ付きの広告なしMP3を作成し、`processing_mode=cut`の番組で配信します。
- `YTDLP_ENABLED` / `YTDLP_BINARY` / `YTDLP_COOKIES_FILE` / `YTDLP_AUDIO_QUALITY` / `YTDLP_EXTRA_ARGS`: YouTube・Twitch・Dailymotion・スタッシュ向けの任意のyt-dlp連携（既定`false`／`yt-dlp`／空／`5`／空）。`yt-dlp`は同梱しません。無効時はYouTubeエピソードと直接音声URL以外のスタッシュを取得できません。
- `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX`: N日経過したYouTubeメディアを再取得して品質とSponsorBlock区間を更新します（`0`で無効、既定`0`）。失敗したyt-dlpダウンロードは最大N回リトライし、保守サイクルごとに失敗を1通のダイジェストWebhookへ集約します（既定`2`）。
- `ITUNES_API_URL`: Apple Podcastsの番組URLを解決するiTunes lookup APIのベースURL（既定`https://itunes.apple.com`）。

## セキュリティとURL取得

- `ALLOW_PRIVATE_URLS`: ローカルのOllamaやQdrantなど、プライベートIP・ループバック宛にアクセスする必要がある場合のみ`true`に設定します。通常時はSSRF対策としてプライベート・予約済みIP範囲をブロックします。

## 認証（OIDC・MFA）

- OIDC SSO（Authorization Code + PKCE S256）。IDトークンの署名をJWKSで検証し、`iss`／`aud`／`exp`／`nonce`を確認したうえで、アカウントを`users.oidc_sub`へ紐付けます（既存アカウントとのメールアドレスのみによる照合は行いません）。
- TOTP二要素認証（再利用防止付き）
- Passkeys（WebAuthn ES256）によるパスワードレスサインイン（設定画面の「セキュリティ」で管理）
- SMTPメールによるパスワードリセット（`AUTH PLAIN`対応の純Rust非同期クライアント、`POST /api/v1/settings/smtp/test`、`POST /api/v1/auth/password/forgot`、`POST /api/v1/auth/password/reset`）
- ワンタイムAPIキー（MCP・外部ツール連携用）
- 任意のリバースプロキシヘッダー認証（`PROXY_AUTH_ENABLED=true`、ヘッダー名は`PROXY_AUTH_HEADER`で変更でき既定は`x-forwarded-user`）。クライアントのIDヘッダーを除去する信頼できるプロキシの背後でのみ有効にします。

## ストレージとメディア

デフォルトではダウンロードした音声をローカルに保存します。`object_store`経由のS3互換ストレージにも対応し、設定画面の自動クリーンアップポリシーでディスク容量を制限できます。ダウンロードにはメディアボリュームの空き容量が16MB以上必要で、書き込み前にファイルサイズを確認します。

フィードにカバー画像がない場合、番組サイトの`apple-touch-icon`、JSON-LDのロゴ、`og:image`、最大のアイコン、`/favicon.ico`の順で代替を探します。同一ホストまたは公開ホストに限定し、番組ごとに1日1回まで試します。見つからない場合は既存のカバー画像を維持します。

未ダウンロードのエピソード音声は既定でMion経由（`/media/episodes/{id}`）でプロキシ配信され、`Range`／`HEAD`／`If-Range`透過とSSRF対策が適用されます。`MEDIA_PROXY_ENABLED=false`で従来の302リダイレクトに戻ります。任意のffmpegトランスコード（`AUDIO_TRANSCODE_ENABLED=true`）で`?quality=smooth|standard|high`と`?pos=`を利用でき、`AUDIO_CUT_ENABLED=true`で`processing_mode=cut`の番組向けにキャッシュ付き広告カット版を生成できます。

## フィード処理とyt-dlp

番組ごとのフィード処理（`PATCH /api/v1/podcasts/{id}/processing`）では`processing_mode`（`pass_through`／`mark_as_ad_chapters`／`cut`）、`processed_feed_only`、`skip_segments_enabled`、取り込みフィルタ（`include_title_regex`、`include_description_regex`、`min_age_days`、`max_age_days`）を設定できます。エピソード要約、学習型スキップ区間、スタッシュ（「あとで聴く」）はエピソードページとサイドバーから利用できます。

`YTDLP_ENABLED=true`でYouTube・Twitch・Dailymotionのソースとスタッシュのダウンロードにyt-dlpを使えるようになります。単一動画のYouTube URLは1エピソードの購読を作成し、`POST /api/v1/podcasts/{id}/youtube/backfill?limit=`でチャンネルやプレイリストの過去動画を追加できます。`YTDLP_REDOWNLOAD_DAYS`と`YTDLP_RETRY_MAX`で古いメディアの更新とリトライを管理します。

## ブラウザPush通知

ブラウザPush通知はWeb Push APIを使います。初回利用時にVAPID鍵ペアを生成し、`server_settings.json`へ保存します。ブラウザでService WorkerのPush購読を使えるようにするには、HTTPS（または`localhost`）でアクセスしてください。設定画面の「通知」セクションで、購読中の番組とフォロー済みホストごとに通知を有効にします。

## 文字起こし・セマンティック検索

エピソードの文字起こしを有効にすると、トランスクリプト全体の全文検索ができます。設定画面で検索モード（**Hybrid / Semantic / Keyword**）を切り替えたり、埋め込みインデックスを再構築したりできます。
