---
title: 快速开始
description: 使用 Docker Compose 部署 Mion 并配置必要的环境变量。
section: Guide
order: 2
---

Mion 提供支持 `linux/amd64` 与 `linux/arm64` 的多架构 Docker 镜像，适用于常规服务器、Apple Silicon Mac 和 Raspberry Pi 5。

## 使用 Docker Compose 启动

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 必填环境变量

- `APP_KEY`：`base64:...` 格式的 32 字节随机密钥。
- `TZ`：时区（例如 `UTC` 或 `Asia/Tokyo`）。

## 存储权限

如果对数据库与媒体目录使用绑定挂载（bind mount），请确保 UID/GID `1000:1000` 拥有写入权限。

## 内置定期维护

`mion-server` 内置定期维护调度器（`POLL_INTERVAL_SECONDS`，最小 `60` 秒），无需外部 cron 即可自动完成 RSS 更新、自动下载与空间清理。
