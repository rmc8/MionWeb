---
title: 運用
description: メンテナンススケジューラ、DBマイグレーション、バックアップ、セキュリティ、トラブルシューティング。
section: 運用
order: 5
---

Dockerでそのまま運用し続けられるよう、定期処理は`mion-server`本体に組み込んでいます。両ランタイムイメージは30秒ごとに`/up`を確認する`HEALTHCHECK`を備えています。

## 内蔵メンテナンススケジューラ

`mion-server`は`POLL_INTERVAL_SECONDS`（最小60秒）ごとに、RSSフィード更新・エピソードの自動ダウンロード・番組ごとの自動キュー設定に従った新着エピソードのキュー投入・購読者とフォロー済みホストへの新しいエピソードのWeb Push通知・ストレージの自動整理・yt-dlpの古いYouTubeメディア再取得とSponsorBlock区間の更新（`YTDLP_REDOWNLOAD_DAYS`）・失敗したyt-dlpダウンロードのリトライ（`YTDLP_RETRY_MAX`、保守サイクルごとに失敗を1通のダイジェストWebhookへ集約）を実行します。外部のcronジョブはいりません。

RSSフィード更新の間隔は番組ごとに自動調整します（`podcasts.fetch_interval_seconds`、直近の公開間隔から1〜24時間）。スケジューラは`next_fetch_at`がまだ先のフィードを飛ばし、番組ページを開いたときは最後の取得から1時間以上経過したフィードを更新します（レスポンスの`refreshing`）。

## データベースとマイグレーション

デフォルトはSQLiteのWALモード（`/app/data/db/mion.sqlite`）です。オプションの`postgres`機能フラグでPostgreSQLにも対応しています。Docker起動時には未適用マイグレーションが自動で実行されます。

v0.2.1のマイグレーション`0001_01_01_000047`は`api_keys.expires_at`を追加します。

v0.2.0のマイグレーション`0001_01_01_000040`は`download_events`・`episode_skip_segments`・`skip_segment_reports`、`0001_01_01_000041`は`episode_summaries`、`0001_01_01_000042`は番組フィードフィルタ列、`0001_01_01_000043`は`stash_items`、`0001_01_01_000044`は`podcasts.youtube_single_video_id`、`0001_01_01_000045`はgPodder同期テーブルと`progress_update_receipts`、`0001_01_01_000046`は`pairing_codes`とAPIキースコープを追加します。

v0.1.14のマイグレーション`0001_01_01_000039`は`push_preferences`と`push_notifications`テーブルを追加します。

v0.1.13のマイグレーション`0001_01_01_000037`は`listening_events.client_event_id`を、`0001_01_01_000038`は`password_reset_tokens`と`passkey_credentials`テーブルを追加します。

v0.1.11のマイグレーション`0001_01_01_000035`は一意な`users.oidc_sub`を、`0001_01_01_000036`は`podcasts.fetch_interval_seconds`を追加します。`oidc_sub`を持たない既存のOIDCアカウントはメールアドレスによる自動紐付けを行いません。

ダウングレードには注意してください。v0.1.10のマイグレーション`0001_01_01_000033`は`abs_bookmarks`を`episode_bookmarks`へ統合し、旧テーブルを削除します。更新後にv0.1.9以前へダウングレードすると、Audiobookshelfのブックマークエンドポイントが動作しなくなります。

## 監視と機能ステータス

`GET /metrics`はPrometheus形式で、稼働状況、番組・YouTube同期件数、メディア容量、DBサイズを公開します。管理者は`GET /api/v1/system/features`または設定画面の機能ステータスカードから各機能・ソースの状態を確認できます。

## バックアップ

`VACUUM INTO`による一貫したSQLiteスナップショットを1日1回作成し、最新7世代を`<DBディレクトリ>/backups/mion-YYYYMMDD.sqlite`へ保存します。管理APIの`GET /api/v1/system/backup`から取得するか、コンテナ停止中にDBファイルをコピーすることもできます。メディアディレクトリと`server_settings.json`は別途バックアップしてください。

稼働中のサーバーへは管理者専用の`POST /api/v1/system/backup/restore`で復元できます。SQLiteファイルをリクエストボディとしてそのまま送信します。MionはSQLiteヘッダ、`PRAGMA integrity_check`、現在のモバイル同期マイグレーションを含む必須テーブルを検証し、現在のDBを`<DBディレクトリ>/backups/pre-restore-*.sqlite`へスナップショットします。WAL/SHMサイドカーを旧DBと一緒に退避してからアップロードを配置し、接続を開き直します。コンテナ停止中に`mion.sqlite`を差し替えるオフライン復元も引き続き利用できます。復元エンドポイントはドキュメントどおり最大512MBのファイルを受け付け、差し替え後のDBに未適用のマイグレーションを実行します。失敗した場合は復元前のスナップショットへ戻します。

## リバースプロキシとHostヘッダ

別コンテナなど内部ネットワークから中継する場合は、構成に応じて適切な`Host`ヘッダを付与し、`/api/v1/...`へ転送してください。`PROXY_AUTH_ENABLED=true`の場合は、設定したIDヘッダーを上書きまたは除去し、クライアントから直接アクセスできない信頼できるリバースプロキシ経由に限定してください。

## トラブルシューティング

`APP_KEY`未設定時は初回起動時に`<DATA_DIR>/db/app_key`へ自動生成・保存されます。セッション暗号化とシークレット暗号化の鍵を固定したい場合は、`base64:`形式の32バイトランダム鍵を設定してバックアップしてください。

バインドマウントで権限エラーが出る場合は、ホスト側のディレクトリをUID/GID `1000:1000`から書き込み可能にしてください。

ローカルのQdrantやOllamaに届かない場合は、`ALLOW_PRIVATE_URLS=true`を設定してください。

再生に失敗した場合は、設定画面の「診断」でサーバーのバージョン、クライアント情報、直近のAPI・再生・ウィンドウのエラーを確認し、診断情報をコピーできます。再生失敗ダイアログは混在コンテンツ、リダイレクト／CORS／Referer、ネットワーク、デコードの失敗を分類し、再試行・ダウンロードして再生・外部プレイヤーで開く操作を提供します。

`?`（またはヘッダーのキーボードボタン）で、再生・スキップ・ブックマーク（`B`）・検索（`/`）・ヘルプのショートカットを確認できます。
