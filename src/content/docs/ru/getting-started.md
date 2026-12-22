---
title: Начало работы
description: Разверните Mion с помощью Docker Compose и задайте обязательные переменные окружения.
section: Guide
order: 2
---

Mion поставляется в виде мультиархитектурных Docker-образов (`linux/amd64` и `linux/arm64`) для серверов, Mac с Apple Silicon и Raspberry Pi 5.

## Быстрый старт с Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Обязательные переменные окружения

- `APP_KEY`: Случайный 32-байтовый ключ в формате `base64:...`.
- `TZ`: Часовой пояс (например, `UTC` или `Asia/Tokyo`).

## Права доступа к хранилищу

При использовании bind mount для базы данных и медиафайлов убедитесь, что каталоги доступны для записи UID/GID `1000:1000`.

## Фоновое обслуживание

В `mion-server` встроен планировщик (`POLL_INTERVAL_SECONDS`, минимум `60` секунд), который автоматически обновляет RSS, скачивает выпуски и очищает хранилище без внешнего cron.
