---
title: 설정
description: 환경 변수, OIDC/MFA 인증, S3 호환 스토리지, 전사 및 시맨틱 검색을 설정합니다.
section: Guide
order: 3
---

Mion의 대부분 동작은 환경 변수와 앱 내 서버 설정으로 제어됩니다.

## 핵심 환경 변수

- `APP_KEY`: `base64:...` 형식의 무작위 32바이트 키(프로덕션에서는 필수). 서버 시크릿(API 키, VAPID 개인 키, Webhook 시크릿, SMTP 비밀번호)을 `enc:v1:` Encrypt-then-MAC으로 암호화하는 데에도 사용되며, 기존 평문 값은 계속 읽을 수 있습니다.
- `TZ`: 시간대 식별자(예: `UTC`, `Asia/Tokyo`).
- `SERVER_HOST`: 바인드 주소(Docker 이미지 기본값 `0.0.0.0`).
- `SERVER_PORT`: 수신 포트(Docker 이미지 기본값 `8000`).
- `APP_URL`: 인스턴스의 공개 기본 URL(예: `https://mion.example.com`).
- `DATABASE_URL`: SQLite 연결 문자열(Docker 내부 기본값은 `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: 내장 유지보수 스케줄러의 폴백 실행 간격(최소 `60`). 일반적으로 설정의 `refresh_interval_minutes`(15~1440분)가 재시작 없이 반영되며, `0`일 때 이 환경 변수가 사용됩니다.
- `MAX_PARALLEL_DOWNLOADS`: 동시 에피소드 다운로드 최대 개수(기본값 `2`). 추가 다운로드는 빈 슬롯을 기다리며, 디스크 여유 공간이 부족하면 `507 INSUFFICIENT_STORAGE`로 거부됩니다.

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

## 브라우저 푸시 알림

브라우저 푸시 알림은 Web Push API를 사용합니다. 처음 사용할 때 Mion이 VAPID 키 쌍을 생성해 `server_settings.json`에 저장합니다. 브라우저가 Service Worker 푸시 구독을 허용하도록 Mion을 HTTPS(또는 `localhost`)로 제공하세요. 그런 다음 Settings → Notifications에서 구독한 쇼와 팔로우한 호스트별로 알림을 활성화합니다.

## 전사 및 시맨틱 검색

선택적 에피소드 전사를 활성화하면 전사본 전체에 대한 전문 검색이 가능합니다. Settings에서 검색 모드를 **Hybrid**, **Semantic**, **Keyword** 사이에서 전환할 수 있으며, 필요할 때 임베딩 인덱스를 재구축할 수 있습니다.
