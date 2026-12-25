---
title: Exploitation
description: Planificateur de maintenance, migrations de base de données, sauvegardes, notes de sécurité et dépannage.
section: Operations
order: 5
---

Mion est conçu pour demander peu de maintenance lorsqu’il est auto-hébergé dans Docker. Les deux images d’exécution définissent un `HEALTHCHECK` qui interroge `/up` toutes les 30 secondes.

## Planificateur de maintenance intégré

`mion-server` exécute une maintenance périodique au sein du processus principal (`POLL_INTERVAL_SECONDS`, minimum `60` secondes). Elle gère :

- L’actualisation des flux RSS
- Le téléchargement automatique des épisodes
- La mise en file automatique des nouveaux épisodes selon le paramètre de mise en file automatique de chaque podcast
- Notifications push pour les nouveaux épisodes aux abonnés et aux hôtes suivis
- Les politiques de nettoyage du stockage

Les actualisations RSS utilisent des intervalles adaptatifs par podcast (`podcasts.fetch_interval_seconds`, 1 à 24 heures selon le rythme récent de publication). Le planificateur ignore les flux dont `next_fetch_at` est dans le futur, et l’ouverture d’une page de podcast actualise les flux récupérés depuis plus d’une heure (`refreshing` dans la réponse).

Aucune tâche cron externe n’est nécessaire.

## Base de données et migrations

- Backend par défaut : SQLite en mode WAL (`/app/data/db/mion.sqlite`).
- Option facultative : `postgres` pour les déploiements PostgreSQL.
- Les points d’entrée Docker exécutent automatiquement les migrations en attente avant de démarrer le serveur.
- v0.1.13 ajoute `listening_events.client_event_id` (`0001_01_01_000037`) ainsi que les tables `password_reset_tokens` et `passkey_credentials` (`0001_01_01_000038`).
- v0.1.11 ajoute un `users.oidc_sub` unique (`0001_01_01_000035`) et `podcasts.fetch_interval_seconds` (`0001_01_01_000036`) ; les comptes OIDC existants sans `oidc_sub` ne sont pas liés par e-mail.
- Note de rétrogradation : la migration `0001_01_01_000033` de v0.1.10 fusionne `abs_bookmarks` dans `episode_bookmarks` et supprime l’ancienne table. Si vous rétrogradez vers v0.1.9 ou antérieur après la mise à jour, les endpoints de marque-pages Audiobookshelf cessent de fonctionner.

## Supervision et état des fonctionnalités

`GET /metrics` expose des métriques Prometheus (santé de l’instance, synchronisation podcasts/YouTube, espace média et taille de la base). Les administrateurs peuvent consulter `GET /api/v1/system/features` ou la carte d’état dans les Paramètres.

## Sauvegardes

Mion écrit un instantané SQLite cohérent par jour avec `VACUUM INTO` et conserve les 7 plus récents sous `<DB directory>/backups/mion-YYYYMMDD.sqlite`. Vous pouvez aussi télécharger un instantané depuis l’API d’administration (`GET /api/v1/system/backup`) ou copier la base de données lorsque le conteneur est arrêté. Enregistrez le répertoire des médias et `server_settings.json` séparément.

## Proxy inverse et en-tête Host

Lorsque vous passez Mion derrière un proxy en interne (par exemple depuis un autre conteneur), assurez-vous que l’en-tête `Host` correspond à votre domaine configuré si votre déploiement en a besoin, et transférez proprement les requêtes `/api/v1/...`. Si `PROXY_AUTH_ENABLED=true`, n’exposez Mion qu’à travers un proxy inverse de confiance qui remplace ou supprime l’en-tête d’identité configuré et bloque l’accès direct des clients.

## Dépannage

- **Avertissement `APP_KEY` manquant** : Définissez `APP_KEY` avec une clé aléatoire de 32 octets encodée en base64 avant d’exposer le serveur.
- **Erreurs de permission de montage** : Vérifiez que les répertoires hôtes montés sont accessibles en écriture par l’UID/GID `1000:1000`.
- **Qdrant/Ollama internes inaccessibles** : Définissez `ALLOW_PRIVATE_URLS=true` lorsqu’ils pointent vers des points de terminaison en loopback ou sur le réseau local.
- **Échecs de lecture** : Paramètres → Diagnostic affiche la version du serveur, les informations du client et les erreurs récentes d’API, de lecture et de fenêtre, avec une action pour copier le diagnostic. La boîte d’échec de lecture classe les erreurs de contenu mixte, de redirection/CORS/Referer, de réseau et de décodage et propose de réessayer, de télécharger et lire ou d’ouvrir dans un lecteur externe.
- **Raccourcis clavier** : Appuyez sur `?` (ou sur le bouton clavier de l’en-tête) pour afficher les raccourcis de lecture, saut, marque-page (`B`), recherche (`/`) et aide.
