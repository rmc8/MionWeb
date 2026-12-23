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

## Plugin de Mopidy (`mopidy-mion/`)

Explora los pódcast, la cola, las listas de reproducción y la búsqueda de biblioteca de Mion directamente desde Mopidy. Cada pista resuelve una URL de stream de reproductor actualizada mediante `GET /api/v1/episodes/{id}/stream-url`.

## API compatible con Audiobookshelf

Apunta clientes compatibles con Audiobookshelf a `https://<host>/abs`. Están disponibles el inicio de sesión (incluidos códigos TOTP MFA), bibliotecas, estanterías personalizadas, elementos, búsqueda, carátulas, descarga/reproducción con soporte Range, progreso, marcadores, colecciones, CRUD de listas de reproducción, listado/detalle de series y subida.

## Especificación OpenAPI

La especificación OpenAPI se incluye con el backend (`backend/openapi.json`) para crear scripts, clientes o paneles personalizados contra `/api/v1/...`. La interfaz web usa un cliente tipado de `openapi-fetch` generado a partir de esta especificación, y `pnpm openapi:check` verifica que todas las rutas del backend estén documentadas.

## Enlaces públicos para compartir

`POST /api/v1/episodes/{id}/shares` crea un enlace público en `/share/{token}`. Los enlaces no caducan por defecto; indica `expires_in_seconds` (60 a 2592000) para fijar una caducidad. Los metadatos públicos devuelven `expires_at: null` para los enlaces sin caducidad.

## Webhooks

Configura webhooks salientes en Ajustes para recibir notificaciones de eventos como nuevos episodios o trabajos completados, con un botón de prueba integrado.
