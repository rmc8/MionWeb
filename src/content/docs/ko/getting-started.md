---
title: 시작 가이드
description: Docker Compose로 Mion을 실행하고 필수 환경 변수를 설정하는 방법.
section: Guide
order: 2
---

Mion은 일반 서버, Apple Silicon Mac, Raspberry Pi 5에서 동작하는 멀티 아키텍처 Docker 이미지(`linux/amd64`, `linux/arm64`)를 제공합니다.

## Docker Compose로 빠르게 시작

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 필수 환경 변수

- `APP_KEY`: `base64:...` 형식의 무작위 32바이트 키.
- `TZ`: 시간대(예: `UTC`, `Asia/Tokyo`).

## 스토리지 권한

데이터베이스와 미디어 디렉터리를 바인드 마운트할 경우 UID/GID `1000:1000`에 쓰기 권한이 있어야 합니다.

## 자동 유지보수

`mion-server`에는 주기적 유지보수 스케줄러(`POLL_INTERVAL_SECONDS`, 최소 `60`초)가 내장되어 있어 외부 cron 없이도 RSS 갱신, 자동 다운로드, 용량 정리가 실행됩니다.
