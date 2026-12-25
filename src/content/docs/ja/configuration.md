---
title: 設定
description: 環境変数、OIDC/MFA認証、S3互換ストレージ、文字起こし・セマンティック検索の設定。
section: ガイド
order: 3
---

動作は環境変数とアプリ内のサーバー設定で変えます。

## 主な環境変数

- `APP_KEY`: ランダムな32バイト鍵（`base64:...`形式、本番環境では必須）。保存されたサーバーシークレット（APIキー、VAPID秘密鍵、Webhookシークレット、SMTPパスワード）の`enc:v1:`（Encrypt-then-MAC）暗号化にも使われます。既存の平文値も引き続き読み込めます。
- `TZ`: タイムゾーン（例: `UTC`、`Asia/Tokyo`）。
- `SERVER_HOST`: バインドアドレス（Dockerイメージのデフォルトは`0.0.0.0`）。
- `SERVER_PORT`: 待受ポート（Dockerイメージのデフォルトは`8000`）。
- `APP_URL`: 公開URL（例: `https://mion.example.com`）。
- `DATABASE_URL`: SQLite接続文字列（Docker内デフォルトは`/app/data/db/mion.sqlite`）。
- `POLL_INTERVAL_SECONDS`: 内蔵メンテナンススケジューラのフォールバック実行間隔（最小`60`秒）。通常は設定画面の`refresh_interval_minutes`（15〜1440分）が再起動なしで反映され、`0`のときに本値が使われます。
- `MAX_PARALLEL_DOWNLOADS`: 同時に実行するエピソードダウンロードの上限（既定`2`）。上限に達すると追加のダウンロードは空きを待ち、ディスクの空き容量が不足する場合は`507 INSUFFICIENT_STORAGE`で拒否します。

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

## ブラウザPush通知

ブラウザPush通知はWeb Push APIを使います。初回利用時にVAPID鍵ペアを生成し、`server_settings.json`へ保存します。ブラウザでService WorkerのPush購読を使えるようにするには、HTTPS（または`localhost`）でアクセスしてください。設定画面の「通知」セクションで、購読中の番組とフォロー済みホストごとに通知を有効にします。

## 文字起こし・セマンティック検索

エピソードの文字起こしを有効にすると、トランスクリプト全体の全文検索ができます。設定画面で検索モード（**Hybrid / Semantic / Keyword**）を切り替えたり、埋め込みインデックスを再構築したりできます。
