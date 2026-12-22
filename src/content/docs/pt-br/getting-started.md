---
title: Primeiros passos
description: Implante o Mion com Docker Compose e configure as variáveis de ambiente necessárias.
section: Guide
order: 2
---

O Mion oferece imagens Docker multi-arch (`linux/amd64` e `linux/arm64`) para servidores, Macs Apple Silicon e Raspberry Pi 5.

## Início rápido com Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variáveis de ambiente obrigatórias

- `APP_KEY`: Chave aleatória de 32 bytes no formato `base64:...`.
- `TZ`: Fuso horário (por exemplo `UTC` ou `Asia/Tokyo`).

## Permissões de armazenamento

Ao usar bind mounts para o banco de dados e arquivos de mídia, garanta permissão de escrita para UID/GID `1000:1000`.

## Manutenção automática

O `mion-server` inclui um agendador periódico (`POLL_INTERVAL_SECONDS`, mínimo de `60` segundos) que executa atualizações RSS, downloads automáticos e limpeza sem cron externo.
