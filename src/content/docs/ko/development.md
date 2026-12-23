---
title: 개발
description: Mion을 로컬에서 실행하고 저장소 구조를 살펴보며 테스트와 CI 검사를 실행합니다.
section: Development
order: 6
---

## 저장소 구조

- `backend/`: Rust API 서버(`laravel-rust`), 데이터베이스 마이그레이션, 테스트, `openapi.json`.
- `web/`: SvelteKit SPA(pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: GHCR 릴리스용 멀티 스테이지 `Dockerfile` 및 `Dockerfile.prebuilt`.
- `mopidy-mion/`: Mopidy 확장 플러그인.
- `scripts/`: 부하 테스트 등의 유틸리티 스크립트.

## 로컬 개발

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## 테스트 및 CI

GitHub Actions에서 다음을 실행합니다.

- 백엔드 검사 및 통합 테스트(`cargo check`, `cargo test`)
- 이전 SQLite 스키마를 앞으로 마이그레이션하는 마이그레이션 업그레이드 테스트(`scripts/test-migration-upgrade.sh`)
- 웹 타입 검사, 단위 테스트, 프로덕션 빌드, OpenAPI 경로 커버리지(`pnpm openapi:check`), 스키마 생성(`pnpm openapi:gen`)
- 멀티 아키텍처 Docker 이미지 빌드(`linux/amd64`, `linux/arm64`) 및 `/api/v1/setup/status` 대상 컨테이너 스모크 테스트
