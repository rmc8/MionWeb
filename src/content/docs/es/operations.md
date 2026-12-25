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

Las actualizaciones RSS usan intervalos adaptativos por pódcast (`podcasts.fetch_interval_seconds`, 1–24 horas según la cadencia reciente de publicación). El planificador omite los feeds cuyo `next_fetch_at` está en el futuro, y abrir la página de un pódcast actualiza los feeds obtenidos hace más de una hora (`refreshing` en la respuesta).

No se necesita ningún cron externo.

## Base de datos y migraciones

- Backend por defecto: SQLite en modo WAL (`/app/data/db/mion.sqlite`).
- Indicador de función opcional: `postgres` para despliegues con PostgreSQL.
- Los puntos de entrada de Docker ejecutan automáticamente las migraciones pendientes antes de iniciar el servidor.
- v0.1.13 añade `listening_events.client_event_id` (`0001_01_01_000037`) y las tablas `password_reset_tokens` y `passkey_credentials` (`0001_01_01_000038`).
- v0.1.11 añade un `users.oidc_sub` único (`0001_01_01_000035`) y `podcasts.fetch_interval_seconds` (`0001_01_01_000036`); las cuentas OIDC existentes sin `oidc_sub` no se vinculan por correo.
- Nota de degradación: la migración `0001_01_01_000033` de v0.1.10 fusiona `abs_bookmarks` en `episode_bookmarks` y elimina la tabla heredada. Si degradas a v0.1.9 o anterior después de actualizar, los endpoints de marcadores de Audiobookshelf dejan de funcionar.

## Monitorización y estado de funciones

`GET /metrics` expone métricas en formato Prometheus sobre salud de la instancia, sincronización de podcasts/YouTube, uso de medios y tamaño de la base de datos. Los administradores pueden consultar `GET /api/v1/system/features` o la tarjeta de estado en Ajustes.

## Copias de seguridad

Mion escribe una instantánea consistente de SQLite al día con `VACUUM INTO` y conserva las 7 más recientes en `<DB directory>/backups/mion-YYYYMMDD.sqlite`. También puedes descargar una instantánea desde la API de administración (`GET /api/v1/system/backup`) o copiar la base de datos con el contenedor detenido. Guarda por separado el directorio de medios y `server_settings.json`.

## Proxy inverso y cabecera Host

Al usar un proxy inverso para Mion internamente (por ejemplo, desde otro contenedor), asegúrate de que la cabecera `Host` coincida con tu dominio configurado si tu despliegue lo requiere, y reenvía correctamente las peticiones `/api/v1/...`. Si `PROXY_AUTH_ENABLED=true`, expón Mion solo detrás de un proxy inverso de confianza que sobrescriba o elimine la cabecera de identidad configurada y bloquee el acceso directo de clientes.

## Solución de problemas

- **Aviso de `APP_KEY` ausente**: Establece `APP_KEY` con una clave aleatoria de 32 bytes codificada en base64 antes de exponer el servidor.
- **Errores de permisos en bind mount**: Asegúrate de que los directorios montados del host sean escribibles por UID/GID `1000:1000`.
- **Qdrant/Ollama interno inaccesible**: Establece `ALLOW_PRIVATE_URLS=true` cuando apuntes a endpoints de bucle invertido o de la red local.
- **Errores de reproducción**: Ajustes → Diagnóstico muestra la versión del servidor, información del cliente y errores recientes de API, reproducción y ventana, con una acción para copiar el diagnóstico. El diálogo de fallo de reproducción clasifica errores de contenido mixto, redirección/CORS/Referer, red y decodificación y ofrece reintentar, descargar y reproducir, o abrir en reproductor externo.
- **Atajos de teclado**: Pulsa `?` (o el botón de teclado de la cabecera) para ver los atajos de reproducción, salto, marcador (`B`), búsqueda (`/`) y ayuda.
