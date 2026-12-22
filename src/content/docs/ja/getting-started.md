---
title: はじめに
description: Docker ComposeでMionを起動し、必要な環境変数を設定する手順。
section: ガイド
order: 2
---

Mionは`linux/amd64`および`linux/arm64`のマルチアーキテクチャDockerイメージを提供しており、一般的なサーバー、Apple Silicon Mac、Raspberry Pi 5で動作します。

## Docker Composeで起動

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 必須の環境変数

- `APP_KEY`: ランダムな32バイトの鍵（`base64:...`形式）。
- `TZ`: タイムゾーン（例: `UTC`、`Asia/Tokyo`）。

## ストレージ権限

データベースやメディアディレクトリをバインドマウントする場合は、UID/GID `1000:1000`から書き込み可能にしてください。

## 定期メンテナンス

`mion-server`には定期メンテナンススケジューラ（`POLL_INTERVAL_SECONDS`、最小60秒）が内蔵されています。外部cronを設定しなくても、RSS更新・自動ダウンロード・容量整理が実行されます。
