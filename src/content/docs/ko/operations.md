---
title: 운영
description: 유지보수 스케줄러, 데이터베이스 마이그레이션, 백업, 보안 참고 사항 및 문제 해결.
section: Operations
order: 5
---

Mion은 Docker에서 셀프 호스팅할 때 유지보수가 적도록 설계되었습니다. 두 런타임 이미지 모두 30초마다 `/up`을 확인하는 `HEALTHCHECK`를 정의합니다.

## 내장 유지보수 스케줄러

`mion-server`는 메인 프로세스 내에서 주기적 유지보수를 실행합니다(`POLL_INTERVAL_SECONDS`, 최소 `60`초). 담당 작업은 다음과 같습니다.

- RSS 피드 갱신
- 에피소드 자동 다운로드
- 팟캐스트별 자동 대기열 설정에 따른 새 에피소드 자동 추가
- 구독자와 팔로우한 호스트에게 새 에피소드에 대한 Web Push 알림
- 스토리지 정리 정책

외부 cron 작업은 필요하지 않습니다.

## 데이터베이스 및 마이그레이션

- 기본 백엔드: WAL 모드의 SQLite(`/app/data/db/mion.sqlite`).
- 선택적 기능 플래그: PostgreSQL 배포용 `postgres`.
- Docker 엔트리포인트가 서버 시작 전에 대기 중인 마이그레이션을 자동으로 실행합니다.
- 다운그레이드 참고: v0.1.10의 마이그레이션 `0001_01_01_000033`은 `abs_bookmarks`를 `episode_bookmarks`로 병합하고 기존 테이블을 삭제합니다. 업그레이드 후 v0.1.9 이하로 다운그레이드하면 Audiobookshelf 북마크 엔드포인트가 동작하지 않습니다.

## 백업

Mion은 매일 `VACUUM INTO`로 일관된 SQLite 스냅샷을 하나 생성하고 최신 7개를 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 아래에 보관합니다. 관리 API(`GET /api/v1/system/backup`)에서 스냅샷을 다운로드하거나 컨테이너가 중지된 상태에서 데이터베이스를 복사할 수도 있습니다. 미디어 디렉터리와 `server_settings.json`은 별도로 저장하세요.

## 리버스 프록시 및 Host 헤더

Mion을 내부에서 프록시할 때(예: 다른 컨테이너에서) 배포 환경이 요구한다면 `Host` 헤더가 설정한 도메인과 일치하도록 하고, `/api/v1/...` 요청을 깨끗하게 전달하세요. `PROXY_AUTH_ENABLED=true`이면 설정한 신원 헤더를 덮어쓰거나 제거하고 클라이언트의 직접 접근을 차단하는 신뢰할 수 있는 리버스 프록시를 통해서만 Mion을 노출하세요.

## 문제 해결

- **`APP_KEY` 누락 경고**: 서버를 외부에 노출하기 전에 `APP_KEY`를 base64로 인코딩된 32바이트 무작위 키로 설정하세요.
- **바인드 마운트 권한 오류**: 마운트된 호스트 디렉터리가 UID/GID `1000:1000`에서 쓰기 가능한지 확인하세요.
- **내부 Qdrant/Ollama에 접근 불가**: 루프백 또는 LAN 엔드포인트를 가리키는 경우 `ALLOW_PRIVATE_URLS=true`를 설정하세요.
