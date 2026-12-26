---
title: 연동
description: Mion을 gPodder 클라이언트, MCP AI 에이전트, Mopidy, OpenAPI 도구, 웹훅과 연결합니다.
section: Guide
order: 4
---

Mion은 여러 표준 인터페이스를 제공하므로 웹 UI 바깥에서도 청취, 자동화, 라이브러리 조회가 가능합니다.

## gPodder API v2

gPodder 호환 팟캐스트 클라이언트(AntennaPod, Kasts 등)와 구독, 재생 위치, 기기, 설정, 즐겨찾기, 챕터, 목록, 결합 기기 업데이트를 동기화합니다. Basic 인증 엔드포인트는 알 수 없는 계정에 대해 타이밍 균등화가 적용된 속도 제한이 걸립니다. 즐겨찾기는 `DELETE /api/2/favorites/{username}`으로 멱등 삭제할 수 있고, 기기는 `last_sync_at`을 반환하며, Nextcloud gPodder Sync 클라이언트는 `/index.php/apps/gpoddersync/...`의 별칭을 사용할 수 있습니다.

## 내장 MCP 서버

Mion에는 내장 Model Context Protocol(MCP) 서버 엔드포인트가 포함되어 있습니다. 개인 API 키를 사용하면 AI 클라이언트가 다음을 수행할 수 있습니다.

- 팟캐스트, 에피소드, 재생목록, 재생 대기열 조회
- 전사본 검색 및 시맨틱 검색 실행
- 청취 통계 확인 및 대기열/즐겨찾기 관리
- 에피소드 북마크, 재생목록(`update_playlist`, `reorder_playlist`), 스마트 플레이리스트(`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), 재생 완료 상태, 받은편지함 보관 관리
- 팔로우한 호스트 관리(`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), `refresh_podcast`(`force`)로 피드 강제 갱신, `list_podcasts`·`get_episode`에서 Podcasting 2.0 `persons` 조회

## Mopidy 플러그인(`mopidy-mion/`)

Mopidy에서 Mion의 팟캐스트, 대기열, 재생목록, 라이브러리 검색을 직접 둘러볼 수 있습니다. 각 트랙은 `GET /api/v1/episodes/{id}/stream-url`을 통해 최신 재생 스트림 URL을 조회합니다.

## Audiobookshelf 호환 API

Audiobookshelf 호환 클라이언트를 `https://<host>/abs`로 지정하세요. 로그인(TOTP MFA 코드 포함), 라이브러리, 맞춤 선반, 항목, 검색, 커버, Range를 지원하는 다운로드/재생, 진행률, 북마크, 컬렉션, 플레이리스트 CRUD, 시리즈 목록/상세, 업로드를 사용할 수 있습니다. 북마크 엔드포인트는 Mion의 네이티브 북마크와 `episode_bookmarks`를 공유합니다.

## OpenAPI 명세

OpenAPI 명세가 백엔드에 포함되어(`backend/openapi.json`) 있어 `/api/v1/...` 대상 커스텀 스크립트, 클라이언트, 대시보드를 만들 수 있습니다. 웹 UI는 이 명세에서 생성한 `openapi-fetch` 타입 클라이언트를 사용하며, `pnpm openapi:check`로 모든 백엔드 경로가 문서화되었는지 검증합니다.

## 공개 공유 링크

`POST /api/v1/episodes/{id}/shares`는 `/share/{token}`에 공개 링크를 만듭니다. 링크는 기본적으로 만료되지 않으며, `expires_in_seconds`(60~2592000)를 지정하면 만료를 설정할 수 있습니다. 만료 없는 링크의 공개 메타데이터는 `expires_at: null`을 반환합니다.

## 에피소드 북마크

`GET /api/v1/bookmarks`는 모든 에피소드의 북마크를 나열합니다. `/api/v1/episodes/{id}/bookmarks`는 에피소드별 북마크의 목록 조회, 생성, 메모 수정, 삭제를 지원합니다. `POST /api/v1/bookmarks/import`는 `/bookmarks` 페이지에서 내보낸 JSON에서 북마크를 가져오며, GUID 또는 ID로 에피소드를 매칭합니다.

## Podcast Index 트렌드

Podcast Index 자격 증명이 설정되면 `GET /api/v1/podcasts/podcastindex/trending`으로 트렌드 팟캐스트를 가져옵니다. `lang`, `cat`, `limit`은 선택 사항입니다. Discover에 Trending 탭이 있습니다.

## HTTPS 피드 업그레이드

`GET /api/v1/podcasts/https-upgrades`는 HTTPS 버전이 유효한 피드를 제공하는 구독 중 HTTP 피드를 나열합니다(결과는 하루 동안 캐시됨). `POST /api/v1/podcasts/{id}/upgrade-url`로 해당 URL로 전환합니다. Discover 미리보기에는 `https_url` 제안이 표시되고 Podcasts 목록에는 HTTPS 전환 작업이 있습니다.

## 외부 플레이어 인계

`POST /api/v1/episodes/{id}/external-url`은 1시간 동안 유효한 서명된 미디어 URL을 반환합니다. `GET /api/v1/external/media/{episode_id}?token=...`은 API 키 없이 Range를 지원해 스트리밍하며, 토큰은 사용자와 에피소드로 제한됩니다. 에피소드 메뉴와 페이지에 "외부 플레이어에서 열기"가 있습니다. YouTube 에피소드는 제외됩니다.

## 모바일 페어링(MionMobile)

Settings에서 API 키를 만들면 서버 URL과 MionMobile이 스캔할 `mion://pair?url=...&api_key=...` QR 코드가 표시됩니다. 서버 URL에는 현재 오리진과 `BASE_PATH`가 사용됩니다.

v0.2.0은 일회용 페어링 코드를 추가했습니다. `POST /api/v1/pairing/codes`가 10분간 유효한 단일 사용 코드를 발급하고(구버전 MionMobile용 직접 키와 함께 표시), 인증 없이 속도 제한이 적용되는 `POST /api/v1/pairing/exchange`가 이를 `mobile` 스코프 API 키로 교환합니다. `POST /api/v1/api-keys`는 명시적 `scope`(`full` 또는 `mobile`)를 받으며, `mobile` 스코프 키는 관리자·매니저 계정에서도 일반 사용자로 동작하고 API 키를 관리할 수 없습니다. 키는 `POST /api/v1/auth/api-key/rotate`(현재 키) 또는 `POST /api/v1/api-keys/{id}/rotate`로 교체할 수 있습니다. `GET /api/v1/version`은 `api_version`과 `capabilities`를 반환하므로 클라이언트가 버전 문자열을 파싱할 필요가 없습니다. API 키는 `expires_in_days`(1–3650; `0` 또는 생략 시 무제한)로 유효 기간을 설정할 수 있으며, 목록에 `expires_at`이 포함됩니다. 만료된 키는 API·다운로드 피드·gPodder 인증에서 거부되고, 교체 시 남은 기간이 유지되며, 취소된 키는 24시간 후 `GET /api/v1/api-keys`에서 사라집니다. OIDC 로그인은 매번 새 키를 만들지 않고 기존 `SSO: <provider>` 키를 교체합니다.

## 양방향 동기화 API

MionMobile 및 다른 동기화 클라이언트는 `GET /api/v1/listening-events`, `client_event_id` 중복 제거가 포함된 `POST /api/v1/listening-events`, 시계 오차 보정용 `server_time_ms`를 담은 `GET /api/v1/progress`를 사용할 수 있습니다. 진행률 업데이트는 `update_id`(별칭 `id`, `client_event_id`)로 멱등 키를 받으며 재전송 시 저장된 결과를 `duplicate: true`와 함께 반환합니다. `GET /api/v1/sync/events`는 이벤트 ID가 있는 SSE를 스트리밍하고 `Last-Event-ID` 또는 `?last_event_id=`로 재연결하면 메모리 버퍼에서 놓친 이벤트를 재생합니다. 구버전 모바일 앱이 초 단위로 보내는 재생 진행률 타임스탬프는 밀리초로 정규화됩니다.

다운로드된 RSS 피드는 토큰 엔드포인트 외에 `?podcast_id=`와 `?tag_id=` 필터를 지원합니다.

## 미디어 프록시, 트랜스코딩 및 처리

`/media/episodes/{id}`는 다운로드하지 않은 에피소드를 `Range` / `HEAD` / `If-Range` 패스스루, SSRF·DNS 필터링, 리디렉션 검증, 타임아웃 및 선택적 `MEDIA_PROXY_REFERER`로 프록시합니다. `MEDIA_PROXY_ENABLED=false`로 기존 302 리디렉션으로 되돌립니다. `AUDIO_TRANSCODE_ENABLED=true`일 때 `?quality=smooth|standard|high`와 `?pos=`로 캐시된 ffmpeg 트랜스코드(`transcode/<episode_id>/...`)를 실행하며, `GET /api/v1/media/capabilities`로 사용 가능 여부를 확인합니다. 웹 플레이어는 모든 스트리밍 에피소드를 `/media/episodes/{id}` 경유로 보내 프록시 전달과 Voice Boost가 교차 출처 제한 없이 동작하도록 합니다.

팟캐스트별 처리는 `PATCH /api/v1/podcasts/{id}/processing`(`processing_mode`, `processed_feed_only`, `skip_segments_enabled`, `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days` 필터)으로 설정합니다. 학습된 스킵 구간은 `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report`(서로 다른 사용자 2명 또는 관리자 1명으로 비활성화), 챕터·SponsorBlock·학습 결과를 병합하는 `GET /api/v1/episodes/{id}/skip-segments`로 관리합니다. `GET` / `POST /api/v1/episodes/{id}/summary`는 추출 또는 LLM 에피소드 요약을 반환합니다. `POST /api/v1/episodes/{id}/cut`은 활성 스킵 구간으로 캐시된 광고 없는 MP3를 생성합니다.

## yt-dlp 소스, Apple Podcasts 및 스태시

`YTDLP_ENABLED=true`이면 YouTube 에피소드를 오디오로 다운로드하고, 단일 영상 YouTube URL로 1개 에피소드 구독을 만들며, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=`로 채널·재생목록의 이전 영상을 추가합니다. Twitch와 Dailymotion 채널 URL은 `/videos` yt-dlp 소스로 정규화됩니다. Apple Podcasts 쇼 URL(`podcasts.apple.com/.../id...`)은 `ITUNES_API_URL`의 iTunes lookup으로 확인합니다. 스태시(“나중에 듣기”)는 `stash_items`와 `/api/v1/stash` CRUD·재시도 엔드포인트를 사용하며, 직접 오디오 URL과 yt-dlp 지원 페이지를 지원하고 개인 다운로드 피드에도 표시됩니다.

## 다운로드 작업 및 분석

`POST /api/v1/jobs/{id}/cancel`로 실행 중인 다운로드 작업을 취소하고 `DELETE /api/v1/jobs`로 완료된 작업을 지웁니다. 작업 업데이트는 SSE 동기화 스트림의 `jobs` 이벤트로 게시됩니다. `download_events`가 완료·실패 다운로드를 기록하고, `GET /api/v1/stats/downloads`가 일별·팟캐스트별·클라이언트별·피드별로 집계합니다. 통계 페이지에는 다운로드 기록 섹션이 있습니다.

## 웹훅

Settings에서 새 에피소드, 피드 오류, `download_failed` 같은 이벤트용 아웃바운드 웹훅을 설정할 수 있으며, 테스트 버튼, HMAC-SHA256 서명(`X-Mion-Timestamp` / `X-Mion-Signature`), 사용자 지정 `webhook_payload_template`, 다중 대상 `apprise_urls` 전송을 지원합니다.
