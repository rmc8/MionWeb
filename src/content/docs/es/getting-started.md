---
title: Primeros pasos
description: Despliega Mion con Docker Compose y configura las variables de entorno necesarias.
section: Guide
order: 2
---

Mion ofrece imágenes Docker multiarquitectura (`linux/amd64` y `linux/arm64`) para servidores, Macs con Apple Silicon y Raspberry Pi 5.

## Inicio rápido con Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variables de entorno necesarias

- `APP_KEY`: Clave aleatoria de 32 bytes en formato `base64:...`.
- `TZ`: Zona horaria (por ejemplo `UTC` o `Asia/Tokyo`).

## Permisos de almacenamiento

Si usas bind mounts para la base de datos y los archivos multimedia, asegúrate de que el UID/GID `1000:1000` tenga permisos de escritura.

## Mantenimiento automático

`mion-server` incluye un planificador de mantenimiento integrado (`POLL_INTERVAL_SECONDS`, mínimo `60` segundos). Las actualizaciones RSS, descargas automáticas y limpieza se ejecutan sin cron externo.
