---
title: Intégrations
description: Connectez Mion aux clients gPodder, aux agents IA MCP, à Mopidy, aux outils OpenAPI et aux webhooks.
section: Guide
order: 4
---

Mion expose plusieurs interfaces standards pour que vous puissiez écouter, automatiser et interroger votre bibliothèque depuis l’extérieur de l’interface web.

## gPodder API v2

Synchronisez abonnements, positions de lecture, appareils, paramètres, favoris, chapitres, listes et mises à jour combinées des appareils avec les clients de podcast compatibles gPodder (comme AntennaPod et Kasts). Les points de terminaison d’authentification basique sont limités en débit avec un temps de réponse égalisé pour les comptes inconnus. Les favoris se suppriment de façon idempotente via `DELETE /api/2/favorites/{username}`, les appareils renvoient `last_sync_at`, et les clients Nextcloud gPodder Sync peuvent utiliser les alias sous `/index.php/apps/gpoddersync/...`.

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

La version 0.2.0 ajoute des codes d’appairage à usage unique : `POST /api/v1/pairing/codes` émet un code valable 10 minutes à usage unique (affiché à côté de la clé directe pour les anciennes versions de MionMobile), et `POST /api/v1/pairing/exchange`, sans authentification et limité en débit, l’échange contre une clé API de portée `mobile`. `POST /api/v1/api-keys` accepte un `scope` explicite (`full` ou `mobile`) ; les clés de portée `mobile` agissent comme des utilisateurs normaux même pour les comptes admin ou gestionnaire et ne peuvent pas gérer les clés API. Faites tourner les clés via `POST /api/v1/auth/api-key/rotate` (clé courante) ou `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` renvoie `api_version` et `capabilities` pour éviter aux clients d’analyser des chaînes de version. Les clés API peuvent définir une durée de vie avec `expires_in_days` (1–3650 ; `0` ou omis = illimité) ; la liste expose `expires_at`, les clés expirées sont refusées pour l’authentification API, flux téléchargés et gPodder, la rotation conserve l’expiration restante et les clés révoquées disparaissent de `GET /api/v1/api-keys` après 24 heures. La connexion OIDC fait tourner la clé `SSO: <provider>` existante au lieu d’en créer une nouvelle à chaque fois.

## API de synchronisation bidirectionnelle

MionMobile et les autres clients peuvent utiliser `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (dédupliqué par `client_event_id`) et `GET /api/v1/progress` (avec `server_time_ms` pour compenser le décalage d’horloge). Les mises à jour de progression acceptent une clé d’idempotence via `update_id` (alias `id`, `client_event_id`) et renvoient le résultat enregistré avec `duplicate: true` lors des nouvelles tentatives. `GET /api/v1/sync/events` diffuse des événements SSE avec identifiants et rejoue les événements manqués depuis un tampon en mémoire lors d’une reconnexion avec `Last-Event-ID` ou `?last_event_id=`. Les horodatages de progression envoyés en secondes par d’anciennes versions mobiles sont normalisés en millisecondes.

Les flux RSS téléchargés acceptent les filtres `?podcast_id=` et `?tag_id=` en plus du point de terminaison à jeton.

## Proxy multimédia, transcodage et traitement

`/media/episodes/{id}` relaie les épisodes non téléchargés avec prise en charge de `Range` / `HEAD` / `If-Range`, filtrage SSRF/DNS, validation des redirections, délais et `MEDIA_PROXY_REFERER` facultatif ; `MEDIA_PROXY_ENABLED=false` rétablit l’ancienne redirection 302. Avec `AUDIO_TRANSCODE_ENABLED=true`, `?quality=smooth|standard|high` et `?pos=` déclenchent des transcodages ffmpeg en cache (`transcode/<episode_id>/...`), et `GET /api/v1/media/capabilities` indique la disponibilité. Le lecteur web fait passer tous les épisodes en streaming par `/media/episodes/{id}` afin que la livraison par proxy et Voice Boost fonctionnent sans restrictions cross-origin.

Le traitement par podcast se configure via `PATCH /api/v1/podcasts/{id}/processing` (`processing_mode`, `processed_feed_only`, `skip_segments_enabled` et filtres `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days`). Les segments de saut appris se gèrent via `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (désactivé par deux utilisateurs distincts ou un admin) et `GET /api/v1/episodes/{id}/skip-segments`, qui fusionne chapitres, SponsorBlock et segments appris. `GET` / `POST /api/v1/episodes/{id}/summary` renvoie des résumés d’épisodes extractifs ou LLM. `POST /api/v1/episodes/{id}/cut` génère un MP3 sans publicité en cache à partir des segments de saut actifs.

## Sources yt-dlp, Apple Podcasts et stash

Avec `YTDLP_ENABLED=true`, les épisodes YouTube sont téléchargés en audio, les URL YouTube d’une seule vidéo créent des abonnements d’un épisode, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` ajoute les anciennes vidéos d’une chaîne ou playlist, et les URL de chaînes Twitch et Dailymotion sont normalisées en sources yt-dlp `/videos`. Les URL d’émissions Apple Podcasts (`podcasts.apple.com/.../id...`) sont résolues via la recherche iTunes avec `ITUNES_API_URL`. Le stash (« écouter plus tard ») utilise `stash_items` et les points de terminaison CRUD/nouvelle tentative `/api/v1/stash`, prend en charge les URL audio directes ou les pages yt-dlp et apparaît dans les flux personnels téléchargés.

## Tâches de téléchargement et analyse

`POST /api/v1/jobs/{id}/cancel` annule une tâche en cours, `DELETE /api/v1/jobs` efface les tâches terminées, et les mises à jour sont publiées comme événements `jobs` sur le flux SSE. `download_events` enregistre les téléchargements réussis et échoués, et `GET /api/v1/stats/downloads` agrège par jour, podcast, client et flux ; la page Statistiques affiche l’historique des téléchargements.

## Webhooks

Configurez des webhooks sortants dans les paramètres pour des événements comme les nouveaux épisodes, erreurs de flux ou `download_failed`, avec bouton de test, signature HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personnalisé et envoi multi-cibles `apprise_urls`.
