---
title: 連携
description: gPodderクライアント、MCP AIエージェント、Mopidy、OpenAPI、Webhookとの連携。
section: ガイド
order: 4
---

Web UI以外からも再生・自動化・検索ができるよう、標準的なAPIと連携機能を用意しています。

## gPodder API v2

gPodder互換のポッドキャストクライアント（AntennaPod、Kastsなど）と購読・再生位置・デバイス・設定・お気に入り・チャプター・リスト・結合アップデートを同期できます。Basic認証エンドポイントにはレート制限とタイミング平準化が組み込まれています。お気に入りは`DELETE /api/2/favorites/{username}`で冪等に削除でき、デバイスは`last_sync_at`を返します。Nextcloud gPodder Syncクライアントは`/index.php/apps/gpoddersync/...`配下のエイリアスを利用できます。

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

v0.2.0では使い捨てペアリングコードを追加しました。`POST /api/v1/pairing/codes`が10分間有効な単回利用コードを発行し（旧MionMobile向けの直接キーと併記）、認証不要・レート制限付きの`POST /api/v1/pairing/exchange`で`mobile`スコープのAPIキーへ交換します。`POST /api/v1/api-keys`は明示的な`scope`（`full`／`mobile`）を受け付け、`mobile`スコープのキーは管理者・マネージャーのアカウントでも通常ユーザーとして動作しAPIキーを管理できません。キーは`POST /api/v1/auth/api-key/rotate`（現在のキー）または`POST /api/v1/api-keys/{id}/rotate`で交換できます。`GET /api/v1/version`は`api_version`と`capabilities`を返すため、クライアントはバージョン文字列を解析する必要がありません。APIキーには`expires_in_days`（1〜3650、`0`または省略で無期限）で有効期限を設定でき、一覧には`expires_at`が含まれます。期限切れのキーはAPI・ダウンロード済みフィード・gPodder認証で拒否されます。ローテーションしても残りの有効期限は引き継がれ、失効したキーは失効から24時間後に`GET /api/v1/api-keys`とWebの一覧に表示されなくなります。OIDCサインインは毎回新しいキーを作らず、既存の`SSO: <provider>`キーをローテーションします。

## 双方向同期API

MionMobileなどの同期クライアントは、`GET /api/v1/listening-events`、`client_event_id`で重複排除する`POST /api/v1/listening-events`、時刻ずれ補正用の`server_time_ms`を含む`GET /api/v1/progress`を利用できます。進捗更新は`update_id`（別名`id`、`client_event_id`）で冪等キーを受け付け、再送時は保存済みの結果を`duplicate: true`付きで返します。`GET /api/v1/sync/events`はイベントID付きのSSEを配信し、`Last-Event-ID`または`?last_event_id=`で再接続するとメモリ内バッファから取りこぼしたイベントを再生します。古いモバイルアプリが秒単位で送る再生進捗タイムスタンプはミリ秒へ正規化されます。

ダウンロード済みRSSフィードはトークンエンドポイントに加えて`?podcast_id=`と`?tag_id=`フィルタに対応します。

## メディアプロキシ・トランスコード・フィード処理

`/media/episodes/{id}`は未ダウンロードのエピソード音声を`Range`／`HEAD`／`If-Range`透過、SSRF・DNS検証、リダイレクト検証、タイムアウト、任意の`MEDIA_PROXY_REFERER`付きでプロキシ配信します。`MEDIA_PROXY_ENABLED=false`で従来の302リダイレクトに戻ります。`AUDIO_TRANSCODE_ENABLED=true`のとき、`?quality=smooth|standard|high`と`?pos=`でキャッシュ付きffmpegトランスコード（`transcode/<episode_id>/...`）を実行し、`GET /api/v1/media/capabilities`で利用可否を返します。Webプレイヤーはストリーミングする全エピソードを`/media/episodes/{id}`経由にして、プロキシ配信とVoice Boostをクロスオリジン制約なしで利用します。

番組ごとの処理は`PATCH /api/v1/podcasts/{id}/processing`（`processing_mode`、`processed_feed_only`、`skip_segments_enabled`、`include_title_regex`／`include_description_regex`／`min_age_days`／`max_age_days`フィルタ）で設定します。学習型スキップ区間は`POST /api/v1/episodes/{id}/skip-segments/detect`、`POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report`（2人の別ユーザーまたは管理者1人で無効化）、チャプター・SponsorBlock・学習結果を統合する`GET /api/v1/episodes/{id}/skip-segments`で管理します。`GET`／`POST /api/v1/episodes/{id}/summary`は抽出またはLLMによるエピソード要約を返します。`POST /api/v1/episodes/{id}/cut`は有効なスキップ区間からキャッシュ付きの広告なしMP3を生成します。

## yt-dlpソース・Apple Podcasts・スタッシュ

`YTDLP_ENABLED=true`ではYouTubeエピソードを音声としてダウンロードし、単一動画のYouTube URLで1エピソードの購読を作成し、`POST /api/v1/podcasts/{id}/youtube/backfill?limit=`でチャンネルやプレイリストの過去動画を追加します。TwitchとDailymotionのチャンネルURLは`/videos`のyt-dlpソースへ正規化されます。Apple Podcastsの番組URL（`podcasts.apple.com/.../id...`）は`ITUNES_API_URL`のiTunes lookupで解決します。スタッシュ（「あとで聴く」）は`stash_items`と`/api/v1/stash`のCRUD・リトライエンドポイントを使い、直接音声URLとyt-dlp対応ページに対応し、個人用ダウンロードフィードにも表示されます。

## ダウンロードジョブと分析

`POST /api/v1/jobs/{id}/cancel`で実行中のダウンロードジョブを取り消し、`DELETE /api/v1/jobs`で完了したジョブを削除します。ジョブの更新はSSE同期ストリームの`jobs`イベントとして配信されます。`download_events`が完了・失敗したダウンロードを記録し、`GET /api/v1/stats/downloads`が日別・番組別・クライアント別・フィード別に集計します。Statsページにはダウンロード履歴セクションがあります。

## Webhook

設定画面から新着エピソード、フィードエラー、`download_failed`などのイベント通知用Webhookを登録できます。テスト送信ボタンに加え、HMAC-SHA256署名（`X-Mion-Timestamp`／`X-Mion-Signature`）、カスタムの`webhook_payload_template`、複数宛先への`apprise_urls`配信に対応します。
