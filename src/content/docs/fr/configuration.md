---
title: Configuration
description: Configurez les variables d’environnement, l’authentification OIDC/MFA, le stockage compatible S3, la transcription et la recherche sémantique.
section: Guide
order: 3
---

La plupart des comportements de Mion se contrôlent via des variables d’environnement et les paramètres serveur de l’application.

## Variables d’environnement principales

- `APP_KEY`: Clé aléatoire de 32 octets au format `base64:...`. Générée automatiquement et conservée dans `<DATA_DIR>/db/app_key` si elle n’est pas définie. Chiffre aussi les secrets serveur (clés API, clé privée VAPID, secret webhook et mot de passe SMTP) avec `enc:v1:` Encrypt-then-MAC ; les anciennes valeurs en clair restent lisibles.
- `TZ`: Identifiant de fuseau horaire (par exemple `UTC` ou `Asia/Tokyo`).
- `SERVER_HOST`: Adresse d’écoute (par défaut `0.0.0.0` dans les images Docker).
- `SERVER_PORT`: Port d’écoute (par défaut `8000` dans les images Docker).
- `APP_URL`: URL de base publique de l’instance (par exemple `https://mion.example.com`).
- `DATABASE_URL`: Chaîne de connexion SQLite (par défaut dans Docker : `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Intervalle de repli du planificateur de maintenance intégré (minimum `60`). Normalement, `refresh_interval_minutes` (15–1440 min) dans les paramètres s'applique sans redémarrage ; cette variable est utilisée lorsqu'il vaut `0`.
- `MAX_PARALLEL_DOWNLOADS`: Nombre maximal de téléchargements d’épisodes simultanés (par défaut `2`). Les téléchargements supplémentaires attendent une place, et un téléchargement est refusé avec `507 INSUFFICIENT_STORAGE` si l’espace disque libre est insuffisant.
- `MEDIA_PROXY_ENABLED` / `MEDIA_PROXY_REFERER` / `MEDIA_PROXY_TIMEOUT_SECONDS`: Proxy de l’audio des épisodes non téléchargés via Mion (par défaut `true` / vide / `30`). `/media/episodes/{id}` relaie l’audio amont avec `Range` / `HEAD` / `If-Range`, filtrage SSRF/DNS, validation des redirections et délais ; `MEDIA_PROXY_ENABLED=false` rétablit l’ancienne redirection 302.
- `AUDIO_TRANSCODE_ENABLED` / `FFMPEG_BINARY` / `AUDIO_TRANSCODE_CACHE_ENABLED`: Transcodage audio optionnel via ffmpeg (par défaut `false` / `ffmpeg` / `true`) avec les préréglages MP3 `smooth` (32 kHz/48 kbps mono), `standard` (44,1 kHz/96 kbps) et `high` (44,1 kHz/128 kbps). ffmpeg n’est pas inclus ; installez-le sur l’hôte avant activation.
- `AUDIO_CUT_ENABLED`: Tâche optionnelle de coupe publicitaire avec `FFMPEG_BINARY` (par défaut `false`). `POST /api/v1/episodes/{id}/cut` crée un MP3 sans publicité en cache, servi pour les podcasts en `processing_mode=cut`.
- `YTDLP_ENABLED` / `YTDLP_BINARY` / `YTDLP_COOKIES_FILE` / `YTDLP_AUDIO_QUALITY` / `YTDLP_EXTRA_ARGS`: Intégration optionnelle yt-dlp pour YouTube, Twitch, Dailymotion et les téléchargements stash (par défaut `false` / `yt-dlp` / vide / `5` / vide). yt-dlp n’est pas inclus ; sans activation, les épisodes YouTube et les URL stash non directes ne sont pas téléchargeables.
- `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX`: Retélécharge les médias YouTube de plus de N jours pour rafraîchir la qualité et les segments SponsorBlock (`0` désactive, par défaut `0`), et réessaie les téléchargements yt-dlp échoués jusqu’à N fois (par défaut `2`) avec un webhook récapitulatif des échecs par cycle.
- `ITUNES_API_URL`: URL de base de l’API de recherche iTunes utilisée pour résoudre les URL d’émissions Apple Podcasts (par défaut `https://itunes.apple.com`).

## Sécurité et récupération d’URL

- `ALLOW_PRIVATE_URLS`: À définir sur `true` uniquement si vous devez joindre des services en loopback/réseau privé (comme un Ollama ou un Qdrant local). Sinon, les clients HTTP sortants bloquent les plages d’IP privées et réservées pour prévenir les attaques SSRF.

## Authentification (OIDC et MFA)

- SSO OIDC (Authorization Code + PKCE S256), avec vérification des signatures des jetons d’identité via JWKS, contrôle de `iss` / `aud` / `exp` / `nonce` et liaison des comptes par `users.oidc_sub` (aucune association des comptes existants par e-mail seul)
- Authentification à deux facteurs TOTP (avec protection contre les rejeux)
- Passkeys (WebAuthn ES256) pour la connexion sans mot de passe, gérés dans Paramètres → Sécurité
- Réinitialisation du mot de passe par SMTP (`AUTH PLAIN`, client pur Rust, `POST /api/v1/settings/smtp/test`, `POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`)
- Clés API à usage unique (limitées aux comptes utilisateurs, utilisées par MCP et les outils externes)
- Authentification optionnelle par en-tête de proxy inverse (`PROXY_AUTH_ENABLED=true` ; nom d’en-tête via `PROXY_AUTH_HEADER`, par défaut `x-forwarded-user`). À activer uniquement derrière un proxy de confiance qui supprime les en-têtes d’identité fournis par le client.

## Stockage et médias

Mion stocke par défaut les fichiers audio téléchargés en local et prend en charge le stockage objet compatible S3 (via `object_store`) pour décharger les fichiers multimédias. Les téléchargements nécessitent au moins 16 Mo d’espace libre sur le volume multimédia et vérifient la taille annoncée du fichier avant l’écriture. Configurez les politiques de nettoyage du stockage dans les paramètres pour limiter l’espace disque utilisé.

Si un flux n’a pas d’image de couverture, Mion la cherche sur le site du podcast (`apple-touch-icon`, logo JSON-LD, `og:image`, plus grande icône, puis `/favicon.ico`) au maximum une fois par jour et par podcast, limité au même hôte ou aux hôtes publics ; la couverture existante est conservée si rien n’est trouvé.

L’audio des épisodes non téléchargés est relayé par défaut via Mion (`/media/episodes/{id}`) avec prise en charge de `Range` / `HEAD` / `If-Range` et protection SSRF ; `MEDIA_PROXY_ENABLED=false` rétablit l’ancienne redirection 302. Le transcodage optionnel ffmpeg (`AUDIO_TRANSCODE_ENABLED=true`) expose `?quality=smooth|standard|high` et `?pos=`, et `AUDIO_CUT_ENABLED=true` active des coupes sans publicité en cache pour les podcasts en `processing_mode=cut`.

## Traitement des flux et yt-dlp

Le traitement par podcast (`PATCH /api/v1/podcasts/{id}/processing`) contrôle `processing_mode` (`pass_through` / `mark_as_ad_chapters` / `cut`), `processed_feed_only`, `skip_segments_enabled` et les filtres d’ingestion (`include_title_regex`, `include_description_regex`, `min_age_days`, `max_age_days`). Les résumés d’épisodes, les segments de saut appris et le stash (« écouter plus tard ») sont disponibles sur la page de l’épisode et dans la barre latérale.

`YTDLP_ENABLED=true` active yt-dlp pour YouTube, Twitch, Dailymotion et les téléchargements stash. Les URL YouTube d’une seule vidéo créent des abonnements d’un épisode, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` ajoute les anciennes vidéos d’une chaîne ou playlist, et `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX` gèrent les médias anciens et les nouvelles tentatives.

## Notifications push du navigateur

Les notifications push du navigateur utilisent l’API Web Push. Lors de la première utilisation, Mion génère une paire de clés VAPID et l’enregistre dans `server_settings.json`. Servez Mion via HTTPS (ou accédez-y via `localhost`) pour que les navigateurs autorisent les abonnements push du service worker. Activez ensuite les notifications pour chaque émission suivie et chaque hôte suivi dans Paramètres → Notifications.

## Transcription et recherche sémantique

La transcription optionnelle des épisodes permet la recherche plein texte dans les transcriptions. Vous pouvez basculer le mode de recherche entre **Hybride**, **Sémantique** et **Mot-clé** dans les paramètres, et déclencher la reconstruction de l’index d’embeddings si nécessaire.
