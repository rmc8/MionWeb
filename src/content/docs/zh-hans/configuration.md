---
title: 配置
description: 配置环境变量、OIDC/MFA 认证、S3 兼容存储、转写与语义搜索。
section: Guide
order: 3
---

Mion 的大部分行为都通过环境变量和应用内服务器设置来控制。

## 核心环境变量

- `APP_KEY`：`base64:...` 格式的 32 字节随机密钥（生产环境必填）。也用于通过 `enc:v1:`（Encrypt-then-MAC）加密保存的服务器机密（API 密钥、VAPID 私钥、Webhook 密钥与 SMTP 密码）；原有明文值仍可读取。
- `TZ`：时区标识（例如 `UTC` 或 `Asia/Tokyo`）。
- `SERVER_HOST`：绑定地址（Docker 镜像中默认为 `0.0.0.0`）。
- `SERVER_PORT`：监听端口（Docker 镜像中默认为 `8000`）。
- `APP_URL`：实例的公开基础 URL（例如 `https://mion.example.com`）。
- `DATABASE_URL`：SQLite 连接字符串（Docker 内默认指向 `/app/data/db/mion.sqlite`）。
- `POLL_INTERVAL_SECONDS`：内置维护调度器的回退间隔（最小 `60`）。通常设置中的 `refresh_interval_minutes`（15–1440 分钟）会无需重启生效；为 `0` 时使用此环境变量。
- `MAX_PARALLEL_DOWNLOADS`：同时进行的单集下载上限（默认 `2`）。超出的下载会等待空位；磁盘剩余空间不足时以 `507 INSUFFICIENT_STORAGE` 拒绝。

## 安全与 URL 获取

- `ALLOW_PRIVATE_URLS`：仅当需要访问回环/私有服务（例如本地 Ollama 或 Qdrant）时才设为 `true`。否则，出站 HTTP 客户端会阻止私有与保留 IP 段以防止 SSRF。

## 认证（OIDC 与 MFA）

- OIDC SSO（Authorization Code + PKCE S256）：通过 JWKS 校验 ID 令牌签名，检查 `iss` / `aud` / `exp` / `nonce`，并按 `users.oidc_sub` 绑定账户（不再仅凭电子邮件匹配现有账户）
- TOTP 双重认证（带重放保护）
- Passkeys（WebAuthn ES256）无密码登录，在“设置 → 安全”中管理
- SMTP 邮件密码重置（纯 Rust 异步客户端、`AUTH PLAIN`、`POST /api/v1/settings/smtp/test`、`POST /api/v1/auth/password/forgot`、`POST /api/v1/auth/password/reset`）
- 一次性 API 密钥（限定在用户账户范围，供 MCP / 外部工具使用）
- 可选的反向代理请求头认证（`PROXY_AUTH_ENABLED=true`；请求头名称通过 `PROXY_AUTH_HEADER` 设置，默认 `x-forwarded-user`）。仅在会移除客户端身份请求头的可信代理后方启用。

## 存储与媒体

Mion 默认将下载的音频保存在本地，并支持 S3 兼容对象存储（通过 `object_store`）来卸载媒体文件。下载需要媒体卷至少有 16 MB 可用空间，并在写入前检查声明的文件大小。可在设置中配置存储清理策略以限制磁盘占用。

当订阅源没有封面图时，Mion 会从播客网站查找（依次为 `apple-touch-icon`、JSON-LD logo、`og:image`、最大图标、`/favicon.ico`），仅限同一主机或公开主机，每个播客每天最多尝试一次；找不到时保留现有封面。

## 浏览器推送通知

浏览器推送通知使用 Web Push API。首次使用时，Mion 会生成 VAPID 密钥对并保存到 `server_settings.json`。请通过 HTTPS 提供 Mion（或通过 `localhost` 访问），以便浏览器允许 Service Worker 推送订阅。随后在设置 → 通知中为已订阅的节目和已关注的主持人启用通知。

## 转写与语义搜索

可选的单集转写功能可对转写文本进行全文搜索。可在设置中切换 **混合**、**语义**、**关键词** 三种搜索模式，并在需要时触发嵌入索引重建。
