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
- エピソードブックマーク、プレイリスト、受信箱のアーカイブ、再生済み状態、スマートプレイリストの操作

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

## Webhook

設定画面から新着エピソードなどのイベント通知用Webhookを登録できます。テスト送信ボタンで疎通確認も行えます。
