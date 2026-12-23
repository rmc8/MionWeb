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

Aucune tâche cron externe n’est nécessaire.

## Base de données et migrations

- Backend par défaut : SQLite en mode WAL (`/app/data/db/mion.sqlite`).
- Option facultative : `postgres` pour les déploiements PostgreSQL.
- Les points d’entrée Docker exécutent automatiquement les migrations en attente avant de démarrer le serveur.
- Note de rétrogradation : la migration `0001_01_01_000033` de v0.1.10 fusionne `abs_bookmarks` dans `episode_bookmarks` et supprime l’ancienne table. Si vous rétrogradez vers v0.1.9 ou antérieur après la mise à jour, les endpoints de marque-pages Audiobookshelf cessent de fonctionner.

## Sauvegardes

Mion écrit un instantané SQLite cohérent par jour avec `VACUUM INTO` et conserve les 7 plus récents sous `<DB directory>/backups/mion-YYYYMMDD.sqlite`. Vous pouvez aussi télécharger un instantané depuis l’API d’administration (`GET /api/v1/system/backup`) ou copier la base de données lorsque le conteneur est arrêté. Enregistrez le répertoire des médias et `server_settings.json` séparément.

## Proxy inverse et en-tête Host

Lorsque vous passez Mion derrière un proxy en interne (par exemple depuis un autre conteneur), assurez-vous que l’en-tête `Host` correspond à votre domaine configuré si votre déploiement en a besoin, et transférez proprement les requêtes `/api/v1/...`. Si `PROXY_AUTH_ENABLED=true`, n’exposez Mion qu’à travers un proxy inverse de confiance qui remplace ou supprime l’en-tête d’identité configuré et bloque l’accès direct des clients.

## Dépannage

- **Avertissement `APP_KEY` manquant** : Définissez `APP_KEY` avec une clé aléatoire de 32 octets encodée en base64 avant d’exposer le serveur.
- **Erreurs de permission de montage** : Vérifiez que les répertoires hôtes montés sont accessibles en écriture par l’UID/GID `1000:1000`.
- **Qdrant/Ollama internes inaccessibles** : Définissez `ALLOW_PRIVATE_URLS=true` lorsqu’ils pointent vers des points de terminaison en loopback ou sur le réseau local.
