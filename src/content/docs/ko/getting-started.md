---
title: 시작 가이드
description: Docker Compose로 Mion을 실행하고 필수 환경 변수를 설정하는 방법.
section: Guide
order: 2
---

Mion은 일반 서버, Apple Silicon Mac, Raspberry Pi 5에서 동작하는 멀티 아키텍처 Docker 이미지(`linux/amd64`, `linux/arm64`)를 제공합니다.

## Docker로 빠르게 시작

미리 빌드된 이미지를 바로 실행합니다.

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

`http://localhost:8000`을 열고 첫 관리자 계정을 만듭니다. `APP_KEY`는 첫 실행 시 자동 생성되어 `/app/data/db/app_key`에 저장됩니다. 직접 키를 쓰려면 `-e APP_KEY=base64:...`를 추가하세요. 호스트 포트를 바꾸려면 `-p <port>:8000` 또는 `.env`의 `MION_PORT`를 사용합니다.

### 소스에서 빌드

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 주요 환경 변수

- `APP_KEY`: `base64:...` 형식의 무작위 32바이트 키. 설정하지 않으면 첫 실행 시 자동 생성되어 `<DATA_DIR>/db/app_key`에 저장됩니다.
- `TZ`: 시간대(예: `UTC`, `Asia/Tokyo`).

## 스토리지 권한

데이터베이스와 미디어 디렉터리를 바인드 마운트할 경우 UID/GID `1000:1000`에 쓰기 권한이 있어야 합니다.

## 자동 유지보수

`mion-server`에는 주기적 유지보수 스케줄러(`POLL_INTERVAL_SECONDS`, 최소 `60`초)가 내장되어 있어 외부 cron 없이도 RSS 갱신, 자동 다운로드, 용량 정리가 실행됩니다.
