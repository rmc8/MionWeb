---
title: Integraciones
description: Conecta Mion con clientes gPodder, agentes de IA MCP, Mopidy, herramientas OpenAPI y webhooks.
section: Guide
order: 4
---

Mion expone varias interfaces estándar para que puedas escuchar, automatizar y consultar tu biblioteca desde fuera de la interfaz web.

## gPodder API v2

Sincroniza suscripciones, posiciones de reproducción y dispositivos con clientes de pódcast compatibles con gPodder. Los endpoints de autenticación básica están limitados en frecuencia con ecualización temporal para cuentas desconocidas.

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

## API de sincronización bidireccional

MionMobile y otros clientes pueden usar `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (deduplicado por `client_event_id`) y `GET /api/v1/progress` (con `server_time_ms` para compensar la deriva de reloj).

## Webhooks

Configura webhooks salientes en Ajustes para eventos como nuevos episodios, errores de feed o `download_failed`, con botón de prueba, firma HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizado y entrega multidestino `apprise_urls`.
