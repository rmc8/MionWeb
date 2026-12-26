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
- Redescarga de medios de YouTube antiguos y refresco de SponsorBlock con yt-dlp (`YTDLP_REDOWNLOAD_DAYS`), más reintentos (`YTDLP_RETRY_MAX`) con un webhook resumen de fallos por ciclo

Las actualizaciones RSS usan intervalos adaptativos por pódcast (`podcasts.fetch_interval_seconds`, 1–24 horas según la cadencia reciente de publicación). El planificador omite los feeds cuyo `next_fetch_at` está en el futuro, y abrir la página de un pódcast actualiza los feeds obtenidos hace más de una hora (`refreshing` en la respuesta).

No se necesita ningún cron externo.

## Base de datos y migraciones

- Backend por defecto: SQLite en modo WAL (`/app/data/db/mion.sqlite`).
- Indicador de función opcional: `postgres` para despliegues con PostgreSQL.
- Los puntos de entrada de Docker ejecutan automáticamente las migraciones pendientes antes de iniciar el servidor.
- v0.2.1 añade `api_keys.expires_at` (`0001_01_01_000047`).
- v0.2.0 añade `download_events`, `episode_skip_segments` y `skip_segment_reports` (`0001_01_01_000040`), `episode_summaries` (`0001_01_01_000041`), columnas de filtros de feed en podcasts (`0001_01_01_000042`), `stash_items` (`0001_01_01_000043`), `podcasts.youtube_single_video_id` (`0001_01_01_000044`), tablas de sincronización gPodder y `progress_update_receipts` (`0001_01_01_000045`), y `pairing_codes` con alcances de clave API (`0001_01_01_000046`).
- v0.1.14 añade `push_preferences` y `push_notifications` (`0001_01_01_000039`).
- v0.1.13 añade `listening_events.client_event_id` (`0001_01_01_000037`) y las tablas `password_reset_tokens` y `passkey_credentials` (`0001_01_01_000038`).
- v0.1.11 añade un `users.oidc_sub` único (`0001_01_01_000035`) y `podcasts.fetch_interval_seconds` (`0001_01_01_000036`); las cuentas OIDC existentes sin `oidc_sub` no se vinculan por correo.
- Nota de degradación: la migración `0001_01_01_000033` de v0.1.10 fusiona `abs_bookmarks` en `episode_bookmarks` y elimina la tabla heredada. Si degradas a v0.1.9 o anterior después de actualizar, los endpoints de marcadores de Audiobookshelf dejan de funcionar.

## Monitorización y estado de funciones

`GET /metrics` expone métricas en formato Prometheus sobre salud de la instancia, sincronización de podcasts/YouTube, uso de medios y tamaño de la base de datos. Los administradores pueden consultar `GET /api/v1/system/features` o la tarjeta de estado en Ajustes.

## Copias de seguridad

Mion escribe una instantánea consistente de SQLite al día con `VACUUM INTO` y conserva las 7 más recientes en `<DB directory>/backups/mion-YYYYMMDD.sqlite`. También puedes descargar una instantánea desde la API de administración (`GET /api/v1/system/backup`) o copiar la base de datos con el contenedor detenido. Guarda por separado el directorio de medios y `server_settings.json`.

Puedes restaurar una copia en un servidor en ejecución con el endpoint solo para administradores `POST /api/v1/system/backup/restore`, enviando el archivo SQLite sin procesar como cuerpo. Mion valida la cabecera SQLite, ejecuta `PRAGMA integrity_check`, comprueba las tablas obligatorias incluida la migración actual de sincronización móvil, guarda una instantánea de la base actual en `<DB directory>/backups/pre-restore-*.sqlite`, mueve los archivos WAL/SHM con la base antigua, coloca la subida y reabre las conexiones. La restauración sin conexión sustituyendo `mion.sqlite` con el contenedor detenido sigue disponible. El endpoint de restauración acepta archivos hasta el límite documentado de 512 MB, aplica las migraciones pendientes a la base restaurada tras el intercambio y revierte al estado anterior si una migración falla.

## Proxy inverso y cabecera Host

Al usar un proxy inverso para Mion internamente (por ejemplo, desde otro contenedor), asegúrate de que la cabecera `Host` coincida con tu dominio configurado si tu despliegue lo requiere, y reenvía correctamente las peticiones `/api/v1/...`. Si `PROXY_AUTH_ENABLED=true`, expón Mion solo detrás de un proxy inverso de confianza que sobrescriba o elimine la cabecera de identidad configurada y bloquee el acceso directo de clientes.

## Solución de problemas

- **Aviso de `APP_KEY` ausente**: Si no se define, Mion genera y guarda un `APP_KEY` en `<DATA_DIR>/db/app_key`. Define una clave fija de 32 bytes codificada en base64 y guárdala si necesitas controlar el cifrado de sesiones y secretos.
- **Errores de permisos en bind mount**: Asegúrate de que los directorios montados del host sean escribibles por UID/GID `1000:1000`.
- **Qdrant/Ollama interno inaccesible**: Establece `ALLOW_PRIVATE_URLS=true` cuando apuntes a endpoints de bucle invertido o de la red local.
- **Errores de reproducción**: Ajustes → Diagnóstico muestra la versión del servidor, información del cliente y errores recientes de API, reproducción y ventana, con una acción para copiar el diagnóstico. El diálogo de fallo de reproducción clasifica errores de contenido mixto, redirección/CORS/Referer, red y decodificación y ofrece reintentar, descargar y reproducir, o abrir en reproductor externo.
- **Atajos de teclado**: Pulsa `?` (o el botón de teclado de la cabecera) para ver los atajos de reproducción, salto, marcador (`B`), búsqueda (`/`) y ayuda.
