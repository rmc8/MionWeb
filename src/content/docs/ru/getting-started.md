---
title: Начало работы
description: Разверните Mion с помощью Docker Compose и задайте обязательные переменные окружения.
section: Guide
order: 2
---

Mion поставляется в виде мультиархитектурных Docker-образов (`linux/amd64` и `linux/arm64`) для серверов, Mac с Apple Silicon и Raspberry Pi 5.

## Быстрый старт с Docker

Запустите готовый образ напрямую:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Откройте `http://localhost:8000` и создайте первую учётную запись администратора. `APP_KEY` создаётся автоматически при первом запуске и сохраняется в `/app/data/db/app_key`; передайте `-e APP_KEY=base64:...`, чтобы использовать собственный ключ. Чтобы изменить порт хоста, укажите `-p <port>:8000` или `MION_PORT` в `.env`.

### Сборка из исходников

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Основные переменные окружения

- `APP_KEY`: Случайный 32-байтовый ключ в формате `base64:...`. При отсутствии генерируется автоматически и сохраняется в `<DATA_DIR>/db/app_key`.
- `TZ`: Часовой пояс (например, `UTC` или `Asia/Tokyo`).

## Права доступа к хранилищу

При использовании bind mount для базы данных и медиафайлов убедитесь, что каталоги доступны для записи UID/GID `1000:1000`.

## Фоновое обслуживание

В `mion-server` встроен планировщик (`POLL_INTERVAL_SECONDS`, минимум `60` секунд), который автоматически обновляет RSS, скачивает выпуски и очищает хранилище без внешнего cron.
