---
title: Configuration
description: Configurez les variables d’environnement, l’authentification OIDC/MFA, le stockage compatible S3, la transcription et la recherche sémantique.
section: Guide
order: 3
---

La plupart des comportements de Mion se contrôlent via des variables d’environnement et les paramètres serveur de l’application.

## Variables d’environnement principales

- `APP_KEY`: Clé aléatoire de 32 octets au format `base64:...` (obligatoire en production). Chiffre aussi les secrets serveur (clés API, clé privée VAPID, secret webhook et mot de passe SMTP) avec `enc:v1:` Encrypt-then-MAC ; les anciennes valeurs en clair restent lisibles.
- `TZ`: Identifiant de fuseau horaire (par exemple `UTC` ou `Asia/Tokyo`).
- `SERVER_HOST`: Adresse d’écoute (par défaut `0.0.0.0` dans les images Docker).
- `SERVER_PORT`: Port d’écoute (par défaut `8000` dans les images Docker).
- `APP_URL`: URL de base publique de l’instance (par exemple `https://mion.example.com`).
- `DATABASE_URL`: Chaîne de connexion SQLite (par défaut dans Docker : `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Intervalle de repli du planificateur de maintenance intégré (minimum `60`). Normalement, `refresh_interval_minutes` (15–1440 min) dans les paramètres s'applique sans redémarrage ; cette variable est utilisée lorsqu'il vaut `0`.
- `MAX_PARALLEL_DOWNLOADS`: Nombre maximal de téléchargements d’épisodes simultanés (par défaut `2`). Les téléchargements supplémentaires attendent une place, et un téléchargement est refusé avec `507 INSUFFICIENT_STORAGE` si l’espace disque libre est insuffisant.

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

## Notifications push du navigateur

Les notifications push du navigateur utilisent l’API Web Push. Lors de la première utilisation, Mion génère une paire de clés VAPID et l’enregistre dans `server_settings.json`. Servez Mion via HTTPS (ou accédez-y via `localhost`) pour que les navigateurs autorisent les abonnements push du service worker. Activez ensuite les notifications pour chaque émission suivie et chaque hôte suivi dans Paramètres → Notifications.

## Transcription et recherche sémantique

La transcription optionnelle des épisodes permet la recherche plein texte dans les transcriptions. Vous pouvez basculer le mode de recherche entre **Hybride**, **Sémantique** et **Mot-clé** dans les paramètres, et déclencher la reconstruction de l’index d’embeddings si nécessaire.
