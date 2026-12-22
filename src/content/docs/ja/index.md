---
title: ドキュメント
description: セルフホスト型ポッドキャストサーバーMionのガイド・設定・リリースノート。
section: ガイド
order: 1
---

MionはRust・SvelteKit・Dockerで動くセルフホスト型ポッドキャストサーバー＆Webプレイヤーです。

## 最初に読むページ

- **はじめに**: Docker Composeでの起動、`APP_KEY`と`TZ`の設定、初回起動の確認手順。
- **リリースノート**: `v0.1.3`〜`v0.1.0`の変更点。

## 構成概要

- `backend/`: Rust製APIサーバー。SQLite（Postgresオプションあり）、RSS同期、OIDC/MFA、S3互換ストレージ、文字起こし・全文検索、gPodder API v2、内蔵MCPサーバーを収めています。
- `web/`: 静的SvelteKit SPA。オフラインService Worker、テーマ切替、11言語i18nに対応します。
- `docker/`: GHCRで配布している`linux/amd64`・`linux/arm64`向けのマルチアーキテクチャイメージです。
