---
title: ドキュメント
description: セルフホスト型ポッドキャストサーバーMionのガイド・設定・リリースノート。
section: ガイド
order: 1
---

MionはRust・SvelteKit・Dockerで動くセルフホスト型ポッドキャストサーバー＆Webプレイヤーです。

## 最初に読むページ

Docker Composeでの起動や`APP_KEY`と`TZ`の設定、初回起動の確認は「はじめに」にまとめています。`v0.1.13`〜`v0.1.0`の変更点はリリースノートで確認できます。

## 構成概要

`backend/`にはRust製APIサーバーを置いています。SQLite（Postgresオプションあり）、RSS同期、OIDC/MFA、S3互換ストレージ、文字起こし・全文検索、gPodder API v2、内蔵MCPサーバーが入っています。

`web/`は静的SvelteKit SPAです。オフラインService Worker、テーマ切替、20言語i18nに対応します。

`docker/`はGHCRで配布している`linux/amd64`・`linux/arm64`向けのマルチアーキテクチャイメージです。
