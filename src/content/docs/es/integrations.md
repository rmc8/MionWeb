---
title: Integraciones
description: Conecta Mion con clientes gPodder, agentes de IA MCP, Mopidy, herramientas OpenAPI y webhooks.
section: Guide
order: 4
---

Mion expone varias interfaces estándar para que puedas escuchar, automatizar y consultar tu biblioteca desde fuera de la interfaz web.

## gPodder API v2

Sincroniza suscripciones, posiciones de reproducción, dispositivos, ajustes, favoritos, capítulos, listas y actualizaciones combinadas de dispositivos con clientes de pódcast compatibles con gPodder (como AntennaPod y Kasts). Los endpoints de autenticación básica están limitados en frecuencia con ecualización temporal para cuentas desconocidas. Los favoritos se eliminan de forma idempotente mediante `DELETE /api/2/favorites/{username}`, los dispositivos informan `last_sync_at` y los clientes Nextcloud gPodder Sync pueden usar los alias bajo `/index.php/apps/gpoddersync/...`.

## Servidor MCP integrado

Mion incluye un endpoint integrado del servidor Model Context Protocol (MCP). Mediante una clave API personal, los clientes de IA pueden:

- Listar pódcast, episodios, listas de reproducción y la cola de reproducción
- Buscar transcripciones y ejecutar búsquedas semánticas
- Consultar estadísticas de escucha y gestionar la cola y los favoritos
- Gestionar marcadores de episodios, listas de reproducción (`update_playlist`, `reorder_playlist`), listas inteligentes (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), estado de reproducción y archivado de la bandeja de entrada
- Gestionar anfitriones seguidos (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), forzar la actualización de feeds con `refresh_podcast` (`force`) y leer `persons` de Podcasting 2.0 desde `list_podcasts` y `get_episode`

## Plugin de Mopidy (`mopidy-mion/`)

Explora los pódcast, la cola, las listas de reproducción y la búsqueda de biblioteca de Mion directamente desde Mopidy. Cada pista resuelve una URL de stream de reproductor actualizada mediante `GET /api/v1/episodes/{id}/stream-url`.

## API compatible con Audiobookshelf

Apunta clientes compatibles con Audiobookshelf a `https://<host>/abs`. Están disponibles el inicio de sesión (incluidos códigos TOTP MFA), bibliotecas, estanterías personalizadas, elementos, búsqueda, carátulas, descarga/reproducción con soporte Range, progreso, marcadores, colecciones, CRUD de listas de reproducción, listado/detalle de series y subida. Los endpoints de marcadores comparten `episode_bookmarks` con los marcadores nativos de Mion.

## Especificación OpenAPI

La especificación OpenAPI se incluye con el backend (`backend/openapi.json`) para crear scripts, clientes o paneles personalizados contra `/api/v1/...`. La interfaz web usa un cliente tipado de `openapi-fetch` generado a partir de esta especificación, y `pnpm openapi:check` verifica que todas las rutas del backend estén documentadas.

## Enlaces públicos para compartir

`POST /api/v1/episodes/{id}/shares` crea un enlace público en `/share/{token}`. Los enlaces no caducan por defecto; indica `expires_in_seconds` (60 a 2592000) para fijar una caducidad. Los metadatos públicos devuelven `expires_at: null` para los enlaces sin caducidad.

## Marcadores de episodios

`GET /api/v1/bookmarks` lista marcadores de todos los episodios. `/api/v1/episodes/{id}/bookmarks` permite listar, crear, actualizar notas y eliminar marcadores de un episodio. `POST /api/v1/bookmarks/import` importa marcadores desde el JSON exportado en la página `/bookmarks`, emparejando episodios por GUID o ID.

## Tendencias de Podcast Index

Con las credenciales de Podcast Index configuradas, `GET /api/v1/podcasts/podcastindex/trending` devuelve podcasts en tendencia; `lang`, `cat` y `limit` son opcionales. Descubrir incluye una pestaña Tendencias.

## Migraciones de feeds a HTTPS

`GET /api/v1/podcasts/https-upgrades` lista los feeds HTTP suscritos cuya versión HTTPS sirve un feed válido (los resultados se cachean un día). `POST /api/v1/podcasts/{id}/upgrade-url` cambia un pódcast a esa URL. Las vistas previas de Descubrir incluyen sugerencias `https_url` y la lista de Pódcast ofrece la acción de cambiar a HTTPS.

## Traspaso a reproductores externos

`POST /api/v1/episodes/{id}/external-url` devuelve una URL de medios firmada válida durante una hora. `GET /api/v1/external/media/{episode_id}?token=...` transmite el episodio con soporte Range sin clave API; el token se limita al usuario y al episodio. Los menús y páginas de episodio ofrecen «Abrir en reproductor externo». Los episodios de YouTube quedan excluidos.

## Vinculación móvil (MionMobile)

Al crear una clave API en Ajustes se muestran la URL del servidor y un código QR que codifica `mion://pair?url=...&api_key=...` para que MionMobile lo escanee. La URL del servidor usa el origen actual y `BASE_PATH`.

La versión 0.2.0 añade códigos de vinculación de un solo uso: `POST /api/v1/pairing/codes` emite un código de un uso válido durante 10 minutos (se muestra junto a la clave directa para versiones antiguas de MionMobile), y `POST /api/v1/pairing/exchange`, sin autenticación y con límite de frecuencia, lo canjea por una clave API con alcance `mobile`. `POST /api/v1/api-keys` acepta un `scope` explícito (`full` o `mobile`); las claves con alcance `mobile` actúan como usuarios normales aunque la cuenta sea administradora o gestora y no pueden gestionar claves API. Rota las claves con `POST /api/v1/auth/api-key/rotate` (clave actual) o `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` devuelve `api_version` y `capabilities` para que los clientes no necesiten analizar cadenas de versión. Las claves API pueden definir una duración con `expires_in_days` (1–3650; `0` u omitido = ilimitado); la lista incluye `expires_at`, las claves caducadas se rechazan en la autenticación de API, feeds descargados y gPodder, la rotación conserva la caducidad restante y las claves revocadas desaparecen de `GET /api/v1/api-keys` tras 24 horas. El inicio de sesión OIDC rota la clave `SSO: <provider>` existente en lugar de crear una nueva cada vez.

## API de sincronización bidireccional

MionMobile y otros clientes pueden usar `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (deduplicado por `client_event_id`) y `GET /api/v1/progress` (con `server_time_ms` para compensar la deriva de reloj). Las actualizaciones de progreso aceptan una clave de idempotencia mediante `update_id` (alias `id`, `client_event_id`) y devuelven el resultado guardado con `duplicate: true` en los reintentos. `GET /api/v1/sync/events` transmite eventos SSE con ID de evento y reproduce los eventos perdidos desde un búfer en memoria al reconectar con `Last-Event-ID` o `?last_event_id=`. Las marcas de tiempo de progreso enviadas en segundos por versiones móviles antiguas se normalizan a milisegundos.

Los feeds RSS descargados admiten los filtros `?podcast_id=` y `?tag_id=` además del endpoint de token.

## Proxy de medios, transcodificación y procesamiento

`/media/episodes/{id}` proxifica episodios no descargados con paso de `Range` / `HEAD` / `If-Range`, filtrado SSRF/DNS, validación de redirecciones, tiempos de espera y `MEDIA_PROXY_REFERER` opcional; `MEDIA_PROXY_ENABLED=false` restaura la redirección 302 anterior. Con `AUDIO_TRANSCODE_ENABLED=true`, `?quality=smooth|standard|high` y `?pos=` activan transcodificaciones ffmpeg en caché (`transcode/<episode_id>/...`), y `GET /api/v1/media/capabilities` informa la disponibilidad. El reproductor web envía todos los episodios transmitidos por `/media/episodes/{id}` para que la entrega por proxy y Voice Boost funcionen sin restricciones de origen cruzado.

El procesamiento por pódcast se configura con `PATCH /api/v1/podcasts/{id}/processing` (`processing_mode`, `processed_feed_only`, `skip_segments_enabled` y filtros `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days`). Los segmentos de salto aprendidos se gestionan con `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (desactivado por dos usuarios distintos o un administrador) y `GET /api/v1/episodes/{id}/skip-segments`, que combina capítulos, SponsorBlock y segmentos aprendidos. `GET` / `POST /api/v1/episodes/{id}/summary` devuelve resúmenes extractivos o LLM de episodios. `POST /api/v1/episodes/{id}/cut` genera un MP3 sin anuncios en caché a partir de segmentos de salto activos.

## Fuentes yt-dlp, Apple Podcasts y stash

Con `YTDLP_ENABLED=true`, los episodios de YouTube se descargan como audio, las URL de un solo video de YouTube crean suscripciones de un episodio, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` añade videos antiguos de canal o lista, y las URL de canales de Twitch y Dailymotion se normalizan a fuentes yt-dlp en `/videos`. Las URL de programas de Apple Podcasts (`podcasts.apple.com/.../id...`) se resuelven mediante la búsqueda de iTunes con `ITUNES_API_URL`. Stash («escuchar más tarde») usa `stash_items` y los endpoints CRUD/reintento `/api/v1/stash`, admite URL de audio directas o páginas compatibles con yt-dlp y aparece en los feeds personales descargados.

## Trabajos de descarga y analítica

`POST /api/v1/jobs/{id}/cancel` cancela un trabajo de descarga en curso, `DELETE /api/v1/jobs` borra los trabajos terminados, y las actualizaciones se publican como eventos `jobs` en el flujo SSE. `download_events` registra descargas completadas y fallidas, y `GET /api/v1/stats/downloads` agrupa por día, pódcast, cliente y feed; la página de Estadísticas muestra el historial de descargas.

## Webhooks

Configura webhooks salientes en Ajustes para eventos como nuevos episodios, errores de feed o `download_failed`, con botón de prueba, firma HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizado y entrega multidestino `apprise_urls`.
