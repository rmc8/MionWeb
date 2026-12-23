---
title: 開発
description: ローカル開発環境の起動、リポジトリ構成、テスト・CIチェック。
section: 開発
order: 6
---

## リポジトリ構成

- `backend/`: Rust APIサーバー（`laravel-rust`）、DBマイグレーション、テスト、`openapi.json`
- `web/`: SvelteKit SPA（pnpm、Tailwind CSS、shadcn-svelte）
- `docker/`: GHCRリリース用マルチステージ`Dockerfile`および`Dockerfile.prebuilt`
- `mopidy-mion/`: Mopidy拡張プラグイン
- `scripts/`: 負荷テストなどの補助スクリプト

## ローカル開発

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## テスト・CI

GitHub Actionsで以下を実行しています。

- バックエンドのビルド・結合テスト（`cargo check`、`cargo test`）
- 旧SQLiteスキーマからのマイグレーションを検証する`scripts/test-migration-upgrade.sh`
- Webフロントエンドの型チェック・単体テスト・本番ビルド、OpenAPIルート網羅チェック（`pnpm openapi:check`）、型定義生成（`pnpm openapi:gen`）
- マルチアーキテクチャDockerイメージ（`linux/amd64`、`linux/arm64`）のビルドおよび`/api/v1/setup/status`スモークテスト
