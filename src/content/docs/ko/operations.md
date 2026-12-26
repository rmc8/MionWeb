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
- 오래된 YouTube 미디어의 yt-dlp 재다운로드와 SponsorBlock 갱신(`YTDLP_REDOWNLOAD_DAYS`), 실패한 yt-dlp 다운로드 재시도(`YTDLP_RETRY_MAX`, 주기마다 실패를 하나의 다이제스트 웹훅으로 집계)

RSS 갱신은 팟캐스트별 적응형 간격(`podcasts.fetch_interval_seconds`, 최근 공개 주기 기준 1~24시간)을 사용합니다. 스케줄러는 `next_fetch_at`이 미래인 피드를 건너뛰고, 팟캐스트 페이지를 열면 마지막 조회 후 1시간이 지난 피드를 갱신합니다(응답의 `refreshing`).

외부 cron 작업은 필요하지 않습니다.

## 데이터베이스 및 마이그레이션

- 기본 백엔드: WAL 모드의 SQLite(`/app/data/db/mion.sqlite`).
- 선택적 기능 플래그: PostgreSQL 배포용 `postgres`.
- Docker 엔트리포인트가 서버 시작 전에 대기 중인 마이그레이션을 자동으로 실행합니다.
- v0.2.1은 `api_keys.expires_at`(`0001_01_01_000047`)을 추가합니다.
- v0.2.0은 `download_events`, `episode_skip_segments`, `skip_segment_reports`(`0001_01_01_000040`), `episode_summaries`(`0001_01_01_000041`), 팟캐스트 피드 필터 열(`0001_01_01_000042`), `stash_items`(`0001_01_01_000043`), `podcasts.youtube_single_video_id`(`0001_01_01_000044`), gPodder 동기화 테이블과 `progress_update_receipts`(`0001_01_01_000045`), `pairing_codes`와 API 키 스코프(`0001_01_01_000046`)를 추가합니다.
- v0.1.14는 `push_preferences`와 `push_notifications`(`0001_01_01_000039`)를 추가합니다.
- v0.1.13은 `listening_events.client_event_id`(`0001_01_01_000037`)와 `password_reset_tokens`, `passkey_credentials` 테이블(`0001_01_01_000038`)을 추가합니다.
- v0.1.11은 고유 `users.oidc_sub`(`0001_01_01_000035`)와 `podcasts.fetch_interval_seconds`(`0001_01_01_000036`)를 추가합니다. `oidc_sub`가 없는 기존 OIDC 계정은 이메일로 연결되지 않습니다.
- 다운그레이드 참고: v0.1.10의 마이그레이션 `0001_01_01_000033`은 `abs_bookmarks`를 `episode_bookmarks`로 병합하고 기존 테이블을 삭제합니다. 업그레이드 후 v0.1.9 이하로 다운그레이드하면 Audiobookshelf 북마크 엔드포인트가 동작하지 않습니다.

## 모니터링 및 기능 상태

`GET /metrics`는 인스턴스 상태, 팟캐스트/YouTube 동기화 수, 미디어 사용량, DB 크기를 Prometheus 형식으로 제공합니다. 관리자는 `GET /api/v1/system/features` 또는 Settings의 기능 상태 카드를 확인할 수 있습니다.

## 백업

Mion은 매일 `VACUUM INTO`로 일관된 SQLite 스냅샷을 하나 생성하고 최신 7개를 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 아래에 보관합니다. 관리 API(`GET /api/v1/system/backup`)에서 스냅샷을 다운로드하거나 컨테이너가 중지된 상태에서 데이터베이스를 복사할 수도 있습니다. 미디어 디렉터리와 `server_settings.json`은 별도로 저장하세요.

실행 중인 서버에는 관리자 전용 `POST /api/v1/system/backup/restore`로 SQLite 파일을 요청 본문으로 그대로 보내 복원합니다. Mion은 SQLite 헤더, `PRAGMA integrity_check`, 현재 모바일 동기화 마이그레이션을 포함한 필수 테이블을 검증하고, 현재 DB를 `<DB directory>/backups/pre-restore-*.sqlite`에 스냅샷한 뒤 WAL/SHM 사이드카를 기존 DB와 함께 이동하고 업로드를 배치한 후 연결을 다시 엽니다. 컨테이너 중지 상태에서 `mion.sqlite`를 교체하는 오프라인 복원도 계속 지원됩니다. 복원 엔드포인트는 문서화된 512MB 제한까지 파일을 받고, 교체 후 복원된 DB에 대기 중인 마이그레이션을 적용하며, 마이그레이션이 실패하면 이전 상태로 롤백합니다.

## 리버스 프록시 및 Host 헤더

Mion을 내부에서 프록시할 때(예: 다른 컨테이너에서) 배포 환경이 요구한다면 `Host` 헤더가 설정한 도메인과 일치하도록 하고, `/api/v1/...` 요청을 깨끗하게 전달하세요. `PROXY_AUTH_ENABLED=true`이면 설정한 신원 헤더를 덮어쓰거나 제거하고 클라이언트의 직접 접근을 차단하는 신뢰할 수 있는 리버스 프록시를 통해서만 Mion을 노출하세요.

## 문제 해결

- **`APP_KEY` 누락 경고**: 설정하지 않으면 Mion이 첫 실행 시 `<DATA_DIR>/db/app_key`에 `APP_KEY`를 자동 생성·저장합니다. 세션과 저장 시크릿 암호화 키를 고정하려면 base64로 인코딩된 32바이트 무작위 키를 설정하고 백업하세요.
- **바인드 마운트 권한 오류**: 마운트된 호스트 디렉터리가 UID/GID `1000:1000`에서 쓰기 가능한지 확인하세요.
- **내부 Qdrant/Ollama에 접근 불가**: 루프백 또는 LAN 엔드포인트를 가리키는 경우 `ALLOW_PRIVATE_URLS=true`를 설정하세요.
- **재생 실패**: Settings → Diagnostics에서 서버 버전, 클라이언트 정보, 최근 API·재생·창 오류를 확인하고 진단 정보를 복사할 수 있습니다. 재생 실패 대화상자는 혼합 콘텐츠, 리디렉트/CORS/Referer, 네트워크, 디코딩 오류를 구분하고 다시 시도, 다운로드 후 재생, 외부 플레이어에서 열기 작업을 제공합니다.
- **키보드 단축키**: `?`(또는 헤더의 키보드 버튼)를 누르면 재생, 건너뛰기, 북마크(`B`), 검색(`/`), 도움말 단축키를 볼 수 있습니다.
