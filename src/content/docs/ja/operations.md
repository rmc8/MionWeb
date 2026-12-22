---
title: 運用
description: メンテナンススケジューラ、DBマイグレーション、バックアップ、セキュリティ、トラブルシューティング。
section: 運用
order: 5
---

Dockerでそのまま運用し続けられるよう、定期処理は`mion-server`本体に組み込んでいます。

## 内蔵メンテナンススケジューラ

`mion-server`は`POLL_INTERVAL_SECONDS`（最小60秒）ごとに、RSSフィード更新・エピソードの自動ダウンロード・ストレージの自動整理を実行します。外部のcronジョブはいりません。

## データベースとマイグレーション

デフォルトはSQLiteのWALモード（`/app/data/db/mion.sqlite`）です。オプションの`postgres`機能フラグでPostgreSQLにも対応しています。Docker起動時には未適用マイグレーションが自動で実行されます。

## バックアップ

`VACUUM INTO`による一貫したSQLiteスナップショットを1日1回作成し、最新7世代を`<DBディレクトリ>/backups/mion-YYYYMMDD.sqlite`へ保存します。管理APIの`GET /api/v1/system/backup`から取得するか、コンテナ停止中にDBファイルをコピーすることもできます。メディアディレクトリと`server_settings.json`は別途バックアップしてください。

## リバースプロキシとHostヘッダ

別コンテナなど内部ネットワークから中継する場合は、構成に応じて適切な`Host`ヘッダを付与し、`/api/v1/...`へ転送してください。

## トラブルシューティング

`APP_KEY`未設定の警告が出た場合は、公開前に`base64:`形式の32バイトランダム鍵を設定してください。

バインドマウントで権限エラーが出る場合は、ホスト側のディレクトリをUID/GID `1000:1000`から書き込み可能にしてください。

ローカルのQdrantやOllamaに届かない場合は、`ALLOW_PRIVATE_URLS=true`を設定してください。
