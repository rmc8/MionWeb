---
title: Démarrage
description: Déployez Mion avec Docker Compose et configurez les variables d’environnement essentielles.
section: Guide
order: 2
---

Mion propose des images Docker multi-arch (`linux/amd64` et `linux/arm64`) adaptées aux serveurs, aux Mac Apple Silicon et au Raspberry Pi 5.

## Démarrage rapide avec Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variables d’environnement requises

- `APP_KEY`: Clé aléatoire de 32 octets au format `base64:...`.
- `TZ`: Fuseau horaire (par exemple `UTC` ou `Asia/Tokyo`).

## Permissions de stockage

En cas de bind mount pour la base de données et les médias, vérifiez que l’UID/GID `1000:1000` dispose des droits d’écriture.

## Maintenance intégrée

`mion-server` intègre un planificateur périodique (`POLL_INTERVAL_SECONDS`, minimum `60` secondes) qui gère automatiquement l’actualisation RSS, les téléchargements et le nettoyage sans cron externe.
