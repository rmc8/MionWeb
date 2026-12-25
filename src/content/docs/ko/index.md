---
title: 문서
description: 셀프 호스트 팟캐스트 서버 Mion의 가이드, 설정 및 릴리스 노트.
section: Guide
order: 1
---

Mion은 Rust, SvelteKit, Docker로 만든 셀프 호스트 팟캐스트 서버 및 웹 플레이어입니다.

## 시작하기

- **시작 가이드**: Docker Compose로 배포하고 `APP_KEY`와 `TZ`를 설정한 뒤 첫 실행을 확인합니다.
- **릴리스 노트**: `v0.1.13`부터 `v0.1.0`까지의 변경 사항을 확인할 수 있습니다.

## 구성 개요

- `backend/`: SQLite(Postgres 옵션 지원), RSS 동기화, OIDC/MFA, S3 호환 스토리지, 전사 및 전문 검색, gPodder API v2, 내장 MCP 서버를 포함한 Rust API 서버.
- `web/`: 오프라인 Service Worker, 테마 전환, 20개 언어를 지원하는 정적 SvelteKit SPA.
- `docker/`: GHCR에 배포되는 `linux/amd64`・`linux/arm64` 멀티 아키텍처 이미지.
