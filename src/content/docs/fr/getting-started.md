---
title: Démarrage
description: Déployez Mion avec Docker Compose et configurez les variables d’environnement essentielles.
section: Guide
order: 2
---

Mion propose des images Docker multi-arch (`linux/amd64` et `linux/arm64`) adaptées aux serveurs, aux Mac Apple Silicon et au Raspberry Pi 5.

## Démarrage rapide avec Docker

Lancez directement l’image préconstruite :

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Ouvrez `http://localhost:8000` et créez le premier compte administrateur. `APP_KEY` est généré automatiquement au premier démarrage et enregistré dans `/app/data/db/app_key` ; ajoutez `-e APP_KEY=base64:...` pour fournir votre propre clé. Pour changer le port hôte, utilisez `-p <port>:8000` ou définissez `MION_PORT` dans `.env`.

### Compiler depuis les sources

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variables d’environnement principales

- `APP_KEY`: Clé aléatoire de 32 octets au format `base64:...`. Générée automatiquement et conservée dans `<DATA_DIR>/db/app_key` si elle n’est pas définie.
- `TZ`: Fuseau horaire (par exemple `UTC` ou `Asia/Tokyo`).

## Permissions de stockage

En cas de bind mount pour la base de données et les médias, vérifiez que l’UID/GID `1000:1000` dispose des droits d’écriture.

## Maintenance intégrée

`mion-server` intègre un planificateur périodique (`POLL_INTERVAL_SECONDS`, minimum `60` secondes) qui gère automatiquement l’actualisation RSS, les téléchargements et le nettoyage sans cron externe.
