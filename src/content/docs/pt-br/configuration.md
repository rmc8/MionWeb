---
title: Configuração
description: Configure variáveis de ambiente, autenticação OIDC/MFA, armazenamento compatível com S3, transcrição e busca semântica.
section: Guide
order: 3
---

A maior parte do comportamento do Mion é controlada por variáveis de ambiente e configurações do servidor no próprio aplicativo.

## Variáveis de ambiente principais

- `APP_KEY`: Chave aleatória de 32 bytes no formato `base64:...` (obrigatória em produção).
- `TZ`: Identificador de fuso horário (por exemplo `UTC` ou `Asia/Tokyo`).
- `SERVER_HOST`: Endereço de bind (padrão `0.0.0.0` nas imagens Docker).
- `SERVER_PORT`: Porta de escuta (padrão `8000` nas imagens Docker).
- `APP_URL`: URL base pública da instância (por exemplo `https://mion.example.com`).
- `DATABASE_URL`: String de conexão SQLite (por padrão, dentro do Docker, aponta para `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Intervalo de fallback do agendador de manutenção integrado (mínimo `60`). Normalmente `refresh_interval_minutes` (15–1440 min) em Configurações é aplicado sem reinicialização; esta variável é usada quando é `0`.
- `MAX_PARALLEL_DOWNLOADS`: Número máximo de downloads simultâneos de episódios (padrão `2`). Downloads adicionais aguardam uma vaga e são rejeitados com `507 INSUFFICIENT_STORAGE` quando o espaço livre em disco é insuficiente.

## Segurança e busca de URLs

- `ALLOW_PRIVATE_URLS`: Defina como `true` apenas se precisar acessar serviços de loopback/privados (como Ollama ou Qdrant locais). Caso contrário, os clientes HTTP de saída bloqueiam faixas de IP privadas e reservadas para prevenir SSRF.

## Autenticação (OIDC e MFA)

- OIDC SSO (Authorization Code + PKCE S256)
- Autenticação de dois fatores TOTP (com proteção contra reenvio)
- Chaves de API de uso único (vinculadas às contas de usuário, usadas pelo MCP / ferramentas externas)
- Autenticação opcional por cabeçalho de proxy reverso (`PROXY_AUTH_ENABLED=true`; nome do cabeçalho em `PROXY_AUTH_HEADER`, padrão `x-forwarded-user`). Ative apenas atrás de um proxy confiável que remova cabeçalhos de identidade enviados pelo cliente.

## Armazenamento e mídia

Por padrão, o Mion armazena localmente o áudio baixado e oferece suporte a armazenamento de objetos compatível com S3 (via `object_store`) para desafogar os arquivos de mídia. Os downloads exigem pelo menos 16 MB de espaço livre no volume de mídia e verificam o tamanho informado do arquivo antes de gravar. Configure as políticas de limpeza de armazenamento nas Configurações para limitar o uso de disco.

## Notificações push no navegador

As notificações push no navegador usam a API Web Push. No primeiro uso, o Mion gera um par de chaves VAPID e o salva em `server_settings.json`. Sirva o Mion via HTTPS (ou acesse via `localhost`) para que os navegadores permitam assinaturas push do service worker. Em seguida, ative as notificações para cada programa assinado e host seguido em Configurações → Notificações.

## Transcrição e busca semântica

A transcrição opcional de episódios possibilita a busca em texto completo nos transcritos. Você pode alternar entre os modos de busca **Hybrid**, **Semantic** e **Keyword** nas Configurações e acionar a reconstrução do índice de embeddings quando necessário.
