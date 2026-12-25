---
title: Intégrations
description: Connectez Mion aux clients gPodder, aux agents IA MCP, à Mopidy, aux outils OpenAPI et aux webhooks.
section: Guide
order: 4
---

Mion expose plusieurs interfaces standards pour que vous puissiez écouter, automatiser et interroger votre bibliothèque depuis l’extérieur de l’interface web.

## gPodder API v2

Synchronisez abonnements, positions de lecture et appareils avec les clients de podcast compatibles gPodder. Les points de terminaison d’authentification basique sont limités en débit avec un temps de réponse égalisé pour les comptes inconnus.

## Serveur MCP intégré

Mion inclut un point de terminaison de serveur Model Context Protocol (MCP) intégré. Grâce à une clé API personnelle, les clients IA peuvent :

- Lister les podcasts, épisodes, playlists et la file de lecture
- Rechercher dans les transcriptions et lancer une recherche sémantique
- Consulter les statistiques d’écoute et gérer la file/les favoris
- Gérer les marque-pages d’épisode, les playlists (`update_playlist`, `reorder_playlist`), les playlists intelligentes (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), l’état de lecture et l’archivage de la boîte de réception
- Gérer les hôtes suivis (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), forcer l’actualisation des flux avec `refresh_podcast` (`force`) et lire les `persons` Podcasting 2.0 depuis `list_podcasts` et `get_episode`

## Plugin Mopidy (`mopidy-mion/`)

Parcourez les podcasts, la file, les playlists et la recherche dans la bibliothèque de Mion directement depuis Mopidy. Chaque piste résout une URL de flux fraîche via `GET /api/v1/episodes/{id}/stream-url`.

## API compatible Audiobookshelf

Pointez les clients compatibles Audiobookshelf vers `https://<host>/abs`. La connexion (y compris les codes TOTP MFA), les bibliothèques, les étagères personnalisées, les éléments, la recherche, les couvertures, le téléchargement/lecture avec prise en charge de Range, la progression, les marque-pages, les collections, le CRUD des playlists, la liste/détail des séries et l’envoi de fichiers sont disponibles. Les endpoints de marque-pages partagent `episode_bookmarks` avec les marque-pages natifs de Mion.

## Spécification OpenAPI

Une spécification OpenAPI est fournie avec le backend (`backend/openapi.json`) pour construire des scripts, clients ou tableaux de bord personnalisés sur `/api/v1/...`. L’interface web utilise un client typé `openapi-fetch` généré à partir de cette spécification, et `pnpm openapi:check` vérifie que chaque route du backend est documentée.

## Liens de partage publics

`POST /api/v1/episodes/{id}/shares` crée un lien public sur `/share/{token}`. Les liens n’expirent pas par défaut ; indiquez `expires_in_seconds` (60 à 2592000) pour définir une expiration. Les métadonnées publiques renvoient `expires_at: null` pour les liens sans expiration.

## Marque-pages d’épisode

`GET /api/v1/bookmarks` liste les marque-pages de tous les épisodes. `/api/v1/episodes/{id}/bookmarks` permet de lister, créer, modifier les notes et supprimer les marque-pages d’un épisode. `POST /api/v1/bookmarks/import` importe des marque-pages depuis le JSON exporté sur la page `/bookmarks`, en associant les épisodes par GUID ou ID.

## Tendances Podcast Index

Avec les identifiants Podcast Index configurés, `GET /api/v1/podcasts/podcastindex/trending` renvoie les podcasts tendance ; `lang`, `cat` et `limit` sont facultatifs. Découvrir comporte un onglet Tendances.

## Passage des flux à HTTPS

`GET /api/v1/podcasts/https-upgrades` liste les flux HTTP abonnés dont la variante HTTPS sert un flux valide (les résultats sont mis en cache un jour). `POST /api/v1/podcasts/{id}/upgrade-url` bascule un podcast vers cette URL. Les aperçus de Découvrir incluent des suggestions `https_url` et la liste des podcasts propose une action de bascule HTTPS.

## Transfert vers un lecteur externe

`POST /api/v1/episodes/{id}/external-url` renvoie une URL de média signée valable une heure. `GET /api/v1/external/media/{episode_id}?token=...` diffuse l’épisode avec prise en charge de Range sans clé API ; le jeton est limité à l’utilisateur et à l’épisode. Les menus et pages d’épisode proposent « Ouvrir dans un lecteur externe ». Les épisodes YouTube sont exclus.

## Appairage mobile (MionMobile)

La création d’une clé API dans les paramètres affiche l’URL du serveur et un QR code encodant `mion://pair?url=...&api_key=...` à scanner par MionMobile. L’URL du serveur utilise l’origine actuelle et `BASE_PATH`.

## API de synchronisation bidirectionnelle

MionMobile et les autres clients peuvent utiliser `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (dédupliqué par `client_event_id`) et `GET /api/v1/progress` (avec `server_time_ms` pour compenser le décalage d’horloge).

## Webhooks

Configurez des webhooks sortants dans les paramètres pour des événements comme les nouveaux épisodes, erreurs de flux ou `download_failed`, avec bouton de test, signature HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personnalisé et envoi multi-cibles `apprise_urls`.
