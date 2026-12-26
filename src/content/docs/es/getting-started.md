---
title: Primeros pasos
description: Despliega Mion con Docker Compose y configura las variables de entorno necesarias.
section: Guide
order: 2
---

Mion ofrece imágenes Docker multiarquitectura (`linux/amd64` y `linux/arm64`) para servidores, Macs con Apple Silicon y Raspberry Pi 5.

## Inicio rápido con Docker

Ejecuta la imagen preconstruida directamente:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Abre `http://localhost:8000` y crea la primera cuenta de administrador. `APP_KEY` se genera automáticamente en el primer arranque y se guarda en `/app/data/db/app_key`; pasa `-e APP_KEY=base64:...` para usar tu propia clave. Para cambiar el puerto del host, usa `-p <port>:8000` o define `MION_PORT` en `.env`.

### Compilar desde el código fuente

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variables de entorno principales

- `APP_KEY`: Clave aleatoria de 32 bytes en formato `base64:...`. Se genera automáticamente y se guarda en `<DATA_DIR>/db/app_key` si no está definida.
- `TZ`: Zona horaria (por ejemplo `UTC` o `Asia/Tokyo`).

## Permisos de almacenamiento

Si usas bind mounts para la base de datos y los archivos multimedia, asegúrate de que el UID/GID `1000:1000` tenga permisos de escritura.

## Mantenimiento automático

`mion-server` incluye un planificador de mantenimiento integrado (`POLL_INTERVAL_SECONDS`, mínimo `60` segundos). Las actualizaciones RSS, descargas automáticas y limpieza se ejecutan sin cron externo.
