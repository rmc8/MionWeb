---
title: Primeiros passos
description: Implante o Mion com Docker Compose e configure as variáveis de ambiente necessárias.
section: Guide
order: 2
---

O Mion oferece imagens Docker multi-arch (`linux/amd64` e `linux/arm64`) para servidores, Macs Apple Silicon e Raspberry Pi 5.

## Início rápido com Docker

Execute a imagem pré-compilada diretamente:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Abra `http://localhost:8000` e crie a primeira conta de administrador. `APP_KEY` é gerada automaticamente na primeira inicialização e salva em `/app/data/db/app_key`; passe `-e APP_KEY=base64:...` para usar sua própria chave. Para alterar a porta do host, use `-p <port>:8000` ou defina `MION_PORT` em `.env`.

### Compilar a partir do código-fonte

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variáveis de ambiente principais

- `APP_KEY`: Chave aleatória de 32 bytes no formato `base64:...`. É gerada automaticamente e salva em `<DATA_DIR>/db/app_key` quando não definida.
- `TZ`: Fuso horário (por exemplo `UTC` ou `Asia/Tokyo`).

## Permissões de armazenamento

Ao usar bind mounts para o banco de dados e arquivos de mídia, garanta permissão de escrita para UID/GID `1000:1000`.

## Manutenção automática

O `mion-server` inclui um agendador periódico (`POLL_INTERVAL_SECONDS`, mínimo de `60` segundos) que executa atualizações RSS, downloads automáticos e limpeza sem cron externo.
