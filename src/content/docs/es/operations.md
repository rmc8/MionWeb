---
title: Operaciones
description: Planificador de mantenimiento, migraciones de base de datos, copias de seguridad, notas de seguridad y solución de problemas.
section: Operations
order: 5
---

Mion está diseñado para requerir poco mantenimiento cuando se autoaloja en Docker. Ambas imágenes de ejecución definen un `HEALTHCHECK` que consulta `/up` cada 30 segundos.

## Planificador de mantenimiento integrado

`mion-server` ejecuta el mantenimiento periódico dentro del proceso principal (`POLL_INTERVAL_SECONDS`, mínimo `60` segundos). Se encarga de:

- Actualizaciones de feeds RSS
- Descargas automáticas de episodios
- Encolado automático de episodios nuevos según el ajuste de autoencolado de cada pódcast
- Notificaciones push de nuevos episodios para suscriptores y anfitriones seguidos
- Políticas de limpieza del almacenamiento

No se necesita ningún cron externo.

## Base de datos y migraciones

- Backend por defecto: SQLite en modo WAL (`/app/data/db/mion.sqlite`).
- Indicador de función opcional: `postgres` para despliegues con PostgreSQL.
- Los puntos de entrada de Docker ejecutan automáticamente las migraciones pendientes antes de iniciar el servidor.
- Nota de degradación: la migración `0001_01_01_000033` de v0.1.10 fusiona `abs_bookmarks` en `episode_bookmarks` y elimina la tabla heredada. Si degradas a v0.1.9 o anterior después de actualizar, los endpoints de marcadores de Audiobookshelf dejan de funcionar.

## Copias de seguridad

Mion escribe una instantánea consistente de SQLite al día con `VACUUM INTO` y conserva las 7 más recientes en `<DB directory>/backups/mion-YYYYMMDD.sqlite`. También puedes descargar una instantánea desde la API de administración (`GET /api/v1/system/backup`) o copiar la base de datos con el contenedor detenido. Guarda por separado el directorio de medios y `server_settings.json`.

## Proxy inverso y cabecera Host

Al usar un proxy inverso para Mion internamente (por ejemplo, desde otro contenedor), asegúrate de que la cabecera `Host` coincida con tu dominio configurado si tu despliegue lo requiere, y reenvía correctamente las peticiones `/api/v1/...`. Si `PROXY_AUTH_ENABLED=true`, expón Mion solo detrás de un proxy inverso de confianza que sobrescriba o elimine la cabecera de identidad configurada y bloquee el acceso directo de clientes.

## Solución de problemas

- **Aviso de `APP_KEY` ausente**: Establece `APP_KEY` con una clave aleatoria de 32 bytes codificada en base64 antes de exponer el servidor.
- **Errores de permisos en bind mount**: Asegúrate de que los directorios montados del host sean escribibles por UID/GID `1000:1000`.
- **Qdrant/Ollama interno inaccesible**: Establece `ALLOW_PRIVATE_URLS=true` cuando apuntes a endpoints de bucle invertido o de la red local.
