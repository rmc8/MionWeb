---
title: 連携
description: gPodderクライアント、MCP AIエージェント、Mopidy、OpenAPI、Webhookとの連携。
section: ガイド
order: 4
---

Web UI以外からも再生・自動化・検索ができるよう、標準的なAPIと連携機能を用意しています。

## gPodder API v2

gPodder互換のポッドキャストクライアントと購読・再生位置・デバイスを同期できます。Basic認証エンドポイントにはレート制限とタイミング平準化が組み込まれています。

## 内蔵MCPサーバー

Model Context Protocol（MCP）サーバーエンドポイントを内蔵しています。APIキーを設定すると、AIクライアントから以下を利用できます。

- 番組・エピソード・プレイリスト・キューの一覧取得
- 文字起こし検索・セマンティック検索
- 聴取統計の参照、キューやお気に入りの操作
- エピソードブックマーク、プレイリスト（`update_playlist`、`reorder_playlist`）、受信箱のアーカイブ、再生済み状態、スマートプレイリスト（`list_smart_playlists`、`update_smart_playlist`、`delete_smart_playlist`）の操作
- フォロー済みホストの管理（`list_hosts`、`list_host_suggestions`、`follow_host`、`unfollow_host`）、`refresh_podcast`の`force`指定によるフィード強制更新、`list_podcasts`・`get_episode`でのPodcasting 2.0 `persons`取得

## Mopidyプラグイン（`mopidy-mion/`）

MopidyからMionの番組・キュー・プレイリスト・ライブラリ検索を参照でき、プレイリストの作成・編集・削除・並び替えにも対応します。再生時は`GET /api/v1/episodes/{id}/stream-url`で最新のストリームURLを取得し、トラック変更・一時停止・停止時に再生進捗をMionへ書き戻します。

## Audiobookshelf互換API

Audiobookshelf互換クライアントのサーバーURLには`https://<host>/abs`を指定します。ログイン（TOTP MFAコードを含む）、ライブラリ、Personalized棚、アイテム、検索、カバー、Range対応のダウンロード・再生、進捗、ブックマーク、コレクション、プレイリストCRUD、シリーズ一覧・詳細、アップロードを利用できます。ブックマークエンドポイントはMion本来のブックマーク機能と`episode_bookmarks`を共有します。

## OpenAPI仕様

バックエンドに`backend/openapi.json`を同梱しており、`/api/v1/...`を呼ぶカスタムスクリプトやダッシュボード開発に利用できます。Web UIはこの仕様から生成した`openapi-fetch`の型付きクライアントを使い、`pnpm openapi:check`で全バックエンドルートが仕様に含まれることを検証します。

## 公開共有リンク

`POST /api/v1/episodes/{id}/shares`で`/share/{token}`の公開リンクを発行します。既定は無期限で、`expires_in_seconds`（60〜2592000秒）を指定すると期限付きになります。期限なしリンクの公開メタデータは`expires_at: null`を返します。

## エピソードブックマーク

`GET /api/v1/bookmarks`で全エピソードのブックマークを一覧できます。`/api/v1/episodes/{id}/bookmarks`はエピソードごとの一覧・作成・メモ更新・削除に対応します。`POST /api/v1/bookmarks/import`は`/bookmarks`ページでエクスポートしたJSONからブックマークを取り込み、エピソードをGUIDまたはIDで照合します。

## Podcast Indexのトレンド

Podcast Indexの認証情報を設定すると、`GET /api/v1/podcasts/podcastindex/trending`でトレンドのポッドキャストを取得できます。`lang`・`cat`・`limit`は任意です。ディスカバリーに「トレンド」タブがあります。

## HTTPSへのフィード移行

`GET /api/v1/podcasts/https-upgrades`は、HTTPS版が有効なフィードを返す購読中のHTTPフィードを一覧します（結果は1日キャッシュされます）。`POST /api/v1/podcasts/{id}/upgrade-url`でそのHTTPS URLへ切り替えます。ディスカバリーのプレビューには`https_url`の候補が表示され、ポッドキャスト一覧からHTTPSへ切り替えられます。

## 外部プレイヤーへの受け渡し

`POST /api/v1/episodes/{id}/external-url`は1時間有効な署名付きメディアURLを返します。`GET /api/v1/external/media/{episode_id}?token=...`はAPIキーなしでRange対応の再生を提供します。トークンはユーザーとエピソードに限定されます。エピソードのメニューとページに「外部プレイヤーで開く」があります。YouTubeエピソードは対象外です。

## モバイルとのペアリング（MionMobile）

設定画面でAPIキーを作成すると、サーバーURLと、MionMobileが読み取る`mion://pair?url=...&api_key=...`のQRコードが表示されます。サーバーURLには現在のオリジンと`BASE_PATH`が使われます。

## 双方向同期API

MionMobileなどの同期クライアントは、`GET /api/v1/listening-events`、`client_event_id`で重複排除する`POST /api/v1/listening-events`、時刻ずれ補正用の`server_time_ms`を含む`GET /api/v1/progress`を利用できます。

## Webhook

設定画面から新着エピソード、フィードエラー、`download_failed`などのイベント通知用Webhookを登録できます。テスト送信ボタンに加え、HMAC-SHA256署名（`X-Mion-Timestamp`／`X-Mion-Signature`）、カスタムの`webhook_payload_template`、複数宛先への`apprise_urls`配信に対応します。
