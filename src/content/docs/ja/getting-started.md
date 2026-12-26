---
title: はじめに
description: ビルド済みDockerイメージまたはDocker ComposeでMionを起動し、必要な環境変数を設定する手順。
section: ガイド
order: 2
---

Mionは`linux/amd64`および`linux/arm64`のマルチアーキテクチャDockerイメージを提供しており、一般的なサーバー、Apple Silicon Mac、Raspberry Pi 5で動作します。

## Dockerで起動

ビルド済みイメージをそのまま起動できます。

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

`http://localhost:8000`を開いて最初の管理者アカウントを作成します。`APP_KEY`は初回起動時に自動生成され、`/app/data/db/app_key`へ保存されます。独自のキーを使う場合は`-e APP_KEY=base64:...`を追加してください。ホスト側の公開ポートは`-p <port>:8000`または`.env`の`MION_PORT`で変更できます。

### ソースからビルド

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 主な環境変数

- `APP_KEY`: ランダムな32バイトの鍵（`base64:...`形式）。未設定時は初回起動時に自動生成され、`<DATA_DIR>/db/app_key`へ保存されます。
- `TZ`: タイムゾーン（例: `UTC`、`Asia/Tokyo`）。

## ストレージ権限

データベースやメディアディレクトリをバインドマウントする場合は、UID/GID `1000:1000`から書き込み可能にしてください。

## 定期メンテナンス

`mion-server`には定期メンテナンススケジューラ（`POLL_INTERVAL_SECONDS`、最小60秒）が内蔵されています。外部cronを設定しなくても、RSS更新・自動ダウンロード・容量整理が実行されます。
