---
title: Operações
description: Agendador de manutenção, migrações de banco de dados, backups, notas de segurança e solução de problemas.
section: Operations
order: 5
---

O Mion foi projetado para exigir pouca manutenção quando auto-hospedado em Docker. As duas imagens de runtime definem um `HEALTHCHECK` que consulta `/up` a cada 30 segundos.

## Agendador de manutenção integrado

O `mion-server` executa manutenção periódica dentro do processo principal (`POLL_INTERVAL_SECONDS`, mínimo de `60` segundos). Ele cuida de:

- Atualização de feeds RSS
- Download automático de episódios
- Enfileiramento automático de novos episódios conforme a configuração de auto-enfileiramento de cada podcast
- Notificações push de novos episódios para assinantes e hosts seguidos
- Políticas de limpeza de armazenamento

As atualizações RSS usam intervalos adaptativos por podcast (`podcasts.fetch_interval_seconds`, 1–24 horas conforme a cadência recente de publicação). O agendador ignora feeds com `next_fetch_at` no futuro, e abrir a página de um podcast atualiza feeds obtidos há mais de uma hora (`refreshing` na resposta).

Nenhum cron externo é necessário.

## Banco de dados e migrações

- Backend padrão: SQLite em modo WAL (`/app/data/db/mion.sqlite`).
- Feature flag opcional: `postgres` para implantações PostgreSQL.
- Os entrypoints do Docker executam automaticamente as migrações pendentes antes de iniciar o servidor.
- v0.1.13 adiciona `listening_events.client_event_id` (`0001_01_01_000037`) e as tabelas `password_reset_tokens` e `passkey_credentials` (`0001_01_01_000038`).
- v0.1.11 adiciona um `users.oidc_sub` único (`0001_01_01_000035`) e `podcasts.fetch_interval_seconds` (`0001_01_01_000036`); contas OIDC existentes sem `oidc_sub` não são vinculadas por e-mail.
- Nota de downgrade: a migração `0001_01_01_000033` do v0.1.10 mescla `abs_bookmarks` em `episode_bookmarks` e remove a tabela legada. Se você fizer downgrade para v0.1.9 ou anterior após atualizar, os endpoints de marcadores do Audiobookshelf deixam de funcionar.

## Monitoramento e status de recursos

`GET /metrics` expõe métricas Prometheus sobre saúde da instância, sincronização de podcasts/YouTube, uso de mídia e tamanho do banco. Administradores podem consultar `GET /api/v1/system/features` ou o cartão de status nas Configurações.

## Backups

O Mion grava um snapshot consistente do SQLite por dia com `VACUUM INTO` e mantém os 7 mais recentes em `<DB directory>/backups/mion-YYYYMMDD.sqlite`. Você também pode baixar um snapshot pela API de administração (`GET /api/v1/system/backup`) ou copiar o banco de dados com o contêiner parado. Salve separadamente o diretório de mídia e o `server_settings.json`.

## Proxy reverso e cabeçalho Host

Ao usar proxy interno para o Mion (por exemplo, a partir de outro contêiner), garanta que o cabeçalho `Host` corresponda ao domínio configurado, se exigido pela sua implantação, e encaminhe corretamente as requisições `/api/v1/...`. Se `PROXY_AUTH_ENABLED=true`, exponha o Mion apenas por meio de um proxy reverso confiável que sobrescreva ou remova o cabeçalho de identidade configurado e bloqueie o acesso direto de clientes.

## Solução de problemas

- **Aviso de `APP_KEY` ausente**: Defina `APP_KEY` como uma chave aleatória de 32 bytes codificada em base64 antes de expor o servidor.
- **Erros de permissão em bind mount**: Garanta que os diretórios montados do host sejam graváveis por UID/GID `1000:1000`.
- **Qdrant/Ollama interno inacessível**: Defina `ALLOW_PRIVATE_URLS=true` ao apontar para endpoints de loopback ou da LAN.
- **Falhas de reprodução**: Configurações → Diagnóstico exibe versão do servidor, informações do cliente e erros recentes de API, reprodução e janela, com uma ação para copiar o diagnóstico. O diálogo de falha de reprodução classifica erros de conteúdo misto, redirecionamento/CORS/Referer, rede e decodificação e oferece tentar novamente, baixar e reproduzir, ou abrir em player externo.
- **Atalhos de teclado**: Pressione `?` (ou o botão de teclado no cabeçalho) para ver os atalhos de reprodução, avanço, marcador (`B`), busca (`/`) e ajuda.
