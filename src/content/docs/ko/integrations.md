---
title: 연동
description: Mion을 gPodder 클라이언트, MCP AI 에이전트, Mopidy, OpenAPI 도구, 웹훅과 연결합니다.
section: Guide
order: 4
---

Mion은 여러 표준 인터페이스를 제공하므로 웹 UI 바깥에서도 청취, 자동화, 라이브러리 조회가 가능합니다.

## gPodder API v2

gPodder 호환 팟캐스트 클라이언트와 구독, 재생 위치, 기기를 동기화합니다. Basic 인증 엔드포인트는 알 수 없는 계정에 대해 타이밍 균등화가 적용된 속도 제한이 걸립니다.

## 내장 MCP 서버

Mion에는 내장 Model Context Protocol(MCP) 서버 엔드포인트가 포함되어 있습니다. 개인 API 키를 사용하면 AI 클라이언트가 다음을 수행할 수 있습니다.

- 팟캐스트, 에피소드, 재생목록, 재생 대기열 조회
- 전사본 검색 및 시맨틱 검색 실행
- 청취 통계 확인 및 대기열/즐겨찾기 관리
- 에피소드 북마크, 재생목록, 스마트 플레이리스트, 재생 완료 상태, 받은편지함 보관 관리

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

## 웹훅

Settings에서 아웃바운드 웹훅을 설정하면 새 에피소드나 작업 완료 같은 이벤트 알림을 받을 수 있으며, 테스트 버튼도 내장되어 있습니다.
