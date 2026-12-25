---
title: Integrações
description: Conecte o Mion com clientes gPodder, agentes de IA via MCP, Mopidy, ferramentas OpenAPI e webhooks.
section: Guide
order: 4
---

O Mion expõe diversas interfaces padrão para você ouvir, automatizar e consultar sua biblioteca fora da interface web.

## gPodder API v2

Sincronize assinaturas, posições de reprodução e dispositivos com clientes de podcast compatíveis com gPodder. Os endpoints de autenticação básica têm taxa limitada com equalização de tempo para contas desconhecidas.

## Servidor MCP integrado

O Mion inclui um endpoint de servidor Model Context Protocol (MCP) integrado. Com uma chave de API pessoal, clientes de IA podem:

- Listar podcasts, episódios, playlists e a fila de reprodução
- Pesquisar transcrições e executar busca semântica
- Consultar estatísticas de escuta e gerenciar fila/favoritos
- Gerenciar marcadores de episódios, playlists (`update_playlist`, `reorder_playlist`), playlists inteligentes (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), estado de reprodução e arquivamento da caixa de entrada
- Gerenciar hosts seguidos (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), forçar a atualização de feeds com `refresh_podcast` (`force`) e ler `persons` do Podcasting 2.0 em `list_podcasts` e `get_episode`

## Plugin Mopidy (`mopidy-mion/`)

Navegue pelos podcasts, fila, playlists e busca da biblioteca do Mion diretamente pelo Mopidy. Cada faixa resolve uma URL de stream nova do player via `GET /api/v1/episodes/{id}/stream-url`.

## API compatível com Audiobookshelf

Aponte clientes compatíveis com Audiobookshelf para `https://<host>/abs`. Estão disponíveis login (incluindo códigos TOTP MFA), bibliotecas, prateleiras personalizadas, itens, busca, capas, download/reprodução com suporte a Range, progresso, marcadores, coleções, CRUD de playlists, listagem/detalhes de séries e upload. Os endpoints de marcadores compartilham `episode_bookmarks` com os marcadores nativos do Mion.

## Especificação OpenAPI

Uma especificação OpenAPI está incluída no backend (`backend/openapi.json`) para criar scripts, clientes ou dashboards personalizados para `/api/v1/...`. A interface web usa um cliente tipado `openapi-fetch` gerado a partir desta especificação, e `pnpm openapi:check` verifica se todas as rotas do backend estão documentadas.

## Links públicos de compartilhamento

`POST /api/v1/episodes/{id}/shares` cria um link público em `/share/{token}`. Os links não expiram por padrão; informe `expires_in_seconds` (60 a 2592000) para definir uma expiração. Os metadados públicos retornam `expires_at: null` para links sem expiração.

## Marcadores de episódios

`GET /api/v1/bookmarks` lista marcadores de todos os episódios. `/api/v1/episodes/{id}/bookmarks` permite listar, criar, atualizar notas e excluir marcadores de um episódio. `POST /api/v1/bookmarks/import` importa marcadores do JSON exportado na página `/bookmarks`, associando episódios por GUID ou ID.

## Tendências do Podcast Index

Com as credenciais do Podcast Index configuradas, `GET /api/v1/podcasts/podcastindex/trending` retorna podcasts em alta; `lang`, `cat` e `limit` são opcionais. Descobrir inclui uma aba Tendências.

## Upgrades de feeds para HTTPS

`GET /api/v1/podcasts/https-upgrades` lista feeds HTTP assinados cuja versão HTTPS serve um feed válido (os resultados ficam em cache por um dia). `POST /api/v1/podcasts/{id}/upgrade-url` troca um podcast para essa URL. As prévias de Descobrir incluem sugestões `https_url` e a lista de Podcasts oferece a ação de trocar para HTTPS.

## Entrega a player externo

`POST /api/v1/episodes/{id}/external-url` retorna uma URL de mídia assinada válida por uma hora. `GET /api/v1/external/media/{episode_id}?token=...` transmite o episódio com suporte a Range sem chave de API; o token é limitado ao usuário e ao episódio. Menus e páginas de episódio oferecem "Abrir em player externo". Episódios do YouTube são excluídos.

## Pareamento móvel (MionMobile)

Criar uma chave de API nas Configurações mostra a URL do servidor e um QR code que codifica `mion://pair?url=...&api_key=...` para o MionMobile escanear. A URL do servidor usa a origem atual e `BASE_PATH`.

## API de sincronização bidirecional

MionMobile e outros clientes podem usar `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (com deduplicação por `client_event_id`) e `GET /api/v1/progress` (com `server_time_ms` para compensação de relógio).

## Webhooks

Configure webhooks de saída nas Configurações para eventos como novos episódios, erros de feed ou `download_failed`, com botão de teste, assinatura HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizado e entrega multidestino `apprise_urls`.
