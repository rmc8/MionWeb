---
title: 설정
description: 환경 변수, OIDC/MFA 인증, S3 호환 스토리지, 전사 및 시맨틱 검색을 설정합니다.
section: Guide
order: 3
---

Mion의 대부분 동작은 환경 변수와 앱 내 서버 설정으로 제어됩니다.

## 핵심 환경 변수

- `APP_KEY`: `base64:...` 형식의 무작위 32바이트 키. 설정하지 않으면 첫 실행 시 자동 생성되어 `<DATA_DIR>/db/app_key`에 저장됩니다. 서버 시크릿(API 키, VAPID 개인 키, Webhook 시크릿, SMTP 비밀번호)을 `enc:v1:` Encrypt-then-MAC으로 암호화하는 데에도 사용되며, 기존 평문 값은 계속 읽을 수 있습니다.
- `TZ`: 시간대 식별자(예: `UTC`, `Asia/Tokyo`).
- `SERVER_HOST`: 바인드 주소(Docker 이미지 기본값 `0.0.0.0`).
- `SERVER_PORT`: 수신 포트(Docker 이미지 기본값 `8000`).
- `APP_URL`: 인스턴스의 공개 기본 URL(예: `https://mion.example.com`).
- `DATABASE_URL`: SQLite 연결 문자열(Docker 내부 기본값은 `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: 내장 유지보수 스케줄러의 폴백 실행 간격(최소 `60`). 일반적으로 설정의 `refresh_interval_minutes`(15~1440분)가 재시작 없이 반영되며, `0`일 때 이 환경 변수가 사용됩니다.
- `MAX_PARALLEL_DOWNLOADS`: 동시 에피소드 다운로드 최대 개수(기본값 `2`). 추가 다운로드는 빈 슬롯을 기다리며, 디스크 여유 공간이 부족하면 `507 INSUFFICIENT_STORAGE`로 거부됩니다.
- `MEDIA_PROXY_ENABLED` / `MEDIA_PROXY_REFERER` / `MEDIA_PROXY_TIMEOUT_SECONDS`: 다운로드하지 않은 에피소드 오디오를 Mion을 통해 프록시합니다(기본값 `true` / 빈 값 / `30`). `/media/episodes/{id}`는 `Range` / `HEAD` / `If-Range` 패스스루, SSRF·DNS 필터링, 리디렉션 검증, 타임아웃을 적용하며 `MEDIA_PROXY_REFERER`로 업스트림 Referer를 지정할 수 있습니다. `MEDIA_PROXY_ENABLED=false`로 기존 302 리디렉션으로 되돌립니다.
- `AUDIO_TRANSCODE_ENABLED` / `FFMPEG_BINARY` / `AUDIO_TRANSCODE_CACHE_ENABLED`: ffmpeg 기반 주문형 오디오 트랜스코딩(기본값 `false` / `ffmpeg` / `true`). `smooth`(32 kHz/48 kbps 모노), `standard`(44.1 kHz/96 kbps), `high`(44.1 kHz/128 kbps) MP3 프리셋을 제공합니다. ffmpeg은 번들되지 않으므로 활성화 전에 별도로 설치하세요.
- `AUDIO_CUT_ENABLED`: `FFMPEG_BINARY`를 사용하는 선택적 광고 컷 재배포 작업(기본값 `false`). `POST /api/v1/episodes/{id}/cut`이 캐시된 광고 없는 MP3를 생성하며 `processing_mode=cut`인 팟캐스트에 제공됩니다.
- `YTDLP_ENABLED` / `YTDLP_BINARY` / `YTDLP_COOKIES_FILE` / `YTDLP_AUDIO_QUALITY` / `YTDLP_EXTRA_ARGS`: YouTube·Twitch·Dailymotion·스태시 다운로드용 선택적 yt-dlp 연동(기본값 `false` / `yt-dlp` / 빈 값 / `5` / 빈 값). yt-dlp은 번들되지 않으며, 비활성화 시 YouTube 에피소드와 직접 오디오 URL이 아닌 스태시는 다운로드할 수 없습니다.
- `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX`: N일 지난 YouTube 미디어를 다시 받아 품질과 SponsorBlock 구간을 갱신하고(`0`으로 비활성, 기본값 `0`), 실패한 yt-dlp 다운로드를 최대 N회 재시도합니다(기본값 `2`). 유지보수 주기마다 실패를 하나의 다이제스트 웹훅으로 집계합니다.
- `ITUNES_API_URL`: Apple Podcasts 쇼 URL을 확인하는 iTunes lookup API의 기본 URL(기본값 `https://itunes.apple.com`).

## 보안 및 URL 가져오기

- `ALLOW_PRIVATE_URLS`: 루프백/비공개 서비스(예: 로컬 Ollama, Qdrant)에 접근해야 할 때만 `true`로 설정합니다. 그렇지 않으면 아웃바운드 HTTP 클라이언트가 SSRF 방지를 위해 비공개 및 예약 IP 대역을 차단합니다.

## 인증(OIDC 및 MFA)

- OIDC SSO(Authorization Code + PKCE S256): JWKS로 ID 토큰 서명을 검증하고 `iss` / `aud` / `exp` / `nonce`를 확인하며, 계정을 `users.oidc_sub`로 연결합니다(기존 계정과 이메일만으로 일치시키지 않음)
- TOTP 2단계 인증(재전송 공격 방지 포함)
- Passkeys(WebAuthn ES256) 비밀번호 없는 로그인(Settings → Security에서 관리)
- SMTP 이메일 비밀번호 재설정(`AUTH PLAIN` 순수 Rust 클라이언트, `POST /api/v1/settings/smtp/test`, `POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`)
- 일회용 API 키(사용자 계정에 범위 지정, MCP / 외부 도구에서 사용)
- 선택적 리버스 프록시 헤더 인증(`PROXY_AUTH_ENABLED=true`, 헤더 이름은 `PROXY_AUTH_HEADER`, 기본값 `x-forwarded-user`). 클라이언트가 보낸 신원 헤더를 제거하는 신뢰할 수 있는 프록시 뒤에서만 활성화하세요.

## 스토리지 및 미디어

Mion은 기본적으로 다운로드한 오디오를 로컬에 저장하며, 미디어 파일 분산을 위해 S3 호환 객체 스토리지(`object_store` 경유)를 지원합니다. 다운로드에는 미디어 볼륨의 여유 공간이 16MB 이상 필요하며, 쓰기 전에 파일 크기를 확인합니다. Settings에서 스토리지 정리 정책을 설정해 디스크 사용량을 제한할 수 있습니다.

피드에 커버 이미지가 없으면 Mion이 팟캐스트 웹사이트에서 `apple-touch-icon`, JSON-LD 로고, `og:image`, 가장 큰 아이콘, `/favicon.ico` 순으로 찾습니다. 동일 호스트 또는 공개 호스트로 제한해 팟캐스트당 하루 최대 한 번 시도하며, 찾지 못하면 기존 커버를 유지합니다.

다운로드하지 않은 에피소드 오디오는 기본적으로 Mion(`/media/episodes/{id}`)을 통해 `Range` / `HEAD` / `If-Range` 패스스루와 SSRF 보호로 프록시됩니다. `MEDIA_PROXY_ENABLED=false`로 기존 302 리디렉션으로 되돌립니다. 선택적 ffmpeg 트랜스코딩(`AUDIO_TRANSCODE_ENABLED=true`)은 `?quality=smooth|standard|high`와 `?pos=`를 제공하며, `AUDIO_CUT_ENABLED=true`로 `processing_mode=cut` 팟캐스트용 캐시된 광고 없는 컷을 생성할 수 있습니다.

## 피드 처리 및 yt-dlp

팟캐스트별 피드 처리(`PATCH /api/v1/podcasts/{id}/processing`)는 `processing_mode`(`pass_through` / `mark_as_ad_chapters` / `cut`), `processed_feed_only`, `skip_segments_enabled` 및 수집 필터(`include_title_regex`, `include_description_regex`, `min_age_days`, `max_age_days`)를 제어합니다. 에피소드 요약, 학습된 스킵 구간, 스태시(“나중에 듣기”)는 에피소드 페이지와 사이드바에서 사용할 수 있습니다.

`YTDLP_ENABLED=true`는 YouTube·Twitch·Dailymotion 소스와 스태시 다운로드에 yt-dlp를 활성화합니다. 단일 영상 YouTube URL은 1개 에피소드 구독을 만들고, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=`로 채널·재생목록의 이전 영상을 추가할 수 있으며, `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX`로 오래된 미디어 갱신과 재시도를 관리합니다.

## 브라우저 푸시 알림

브라우저 푸시 알림은 Web Push API를 사용합니다. 처음 사용할 때 Mion이 VAPID 키 쌍을 생성해 `server_settings.json`에 저장합니다. 브라우저가 Service Worker 푸시 구독을 허용하도록 Mion을 HTTPS(또는 `localhost`)로 제공하세요. 그런 다음 Settings → Notifications에서 구독한 쇼와 팔로우한 호스트별로 알림을 활성화합니다.

## 전사 및 시맨틱 검색

선택적 에피소드 전사를 활성화하면 전사본 전체에 대한 전문 검색이 가능합니다. Settings에서 검색 모드를 **Hybrid**, **Semantic**, **Keyword** 사이에서 전환할 수 있으며, 필요할 때 임베딩 인덱스를 재구축할 수 있습니다.
