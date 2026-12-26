---
title: Integrações
description: Conecte o Mion com clientes gPodder, agentes de IA via MCP, Mopidy, ferramentas OpenAPI e webhooks.
section: Guide
order: 4
---

O Mion expõe diversas interfaces padrão para você ouvir, automatizar e consultar sua biblioteca fora da interface web.

## gPodder API v2

Sincronize assinaturas, posições de reprodução, dispositivos, configurações, favoritos, capítulos, listas e atualizações combinadas de dispositivos com clientes de podcast compatíveis com gPodder (como AntennaPod e Kasts). Os endpoints de autenticação básica têm taxa limitada com equalização de tempo para contas desconhecidas. Favoritos podem ser removidos de forma idempotente via `DELETE /api/2/favorites/{username}`, dispositivos informam `last_sync_at` e clientes Nextcloud gPodder Sync podem usar os aliases em `/index.php/apps/gpoddersync/...`.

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

A versão 0.2.0 adiciona códigos de pareamento de uso único: `POST /api/v1/pairing/codes` emite um código de uso único válido por 10 minutos (exibido junto à chave direta para builds antigos do MionMobile), e `POST /api/v1/pairing/exchange`, sem autenticação e com limite de taxa, o troca por uma chave de API com escopo `mobile`. `POST /api/v1/api-keys` aceita `scope` explícito (`full` ou `mobile`); chaves com escopo `mobile` agem como usuários normais mesmo em contas de admin ou gerente e não podem gerenciar chaves de API. Gire chaves com `POST /api/v1/auth/api-key/rotate` (chave atual) ou `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` retorna `api_version` e `capabilities` para que os clientes não precisem analisar strings de versão. Chaves de API podem definir uma duração com `expires_in_days` (1–3650; `0` ou omitido = ilimitado); a lista inclui `expires_at`, chaves expiradas são rejeitadas na autenticação de API, feeds baixados e gPodder, a rotação preserva a expiração restante e chaves revogadas somem de `GET /api/v1/api-keys` após 24 horas. O login OIDC rotaciona a chave `SSO: <provider>` existente em vez de criar uma nova a cada vez.

## API de sincronização bidirecional

MionMobile e outros clientes podem usar `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (com deduplicação por `client_event_id`) e `GET /api/v1/progress` (com `server_time_ms` para compensação de relógio). Atualizações de progresso aceitam uma chave de idempotência via `update_id` (aliases `id`, `client_event_id`) e retornam o resultado salvo com `duplicate: true` em reenvios. `GET /api/v1/sync/events` transmite eventos SSE com IDs e reproduz eventos perdidos de um buffer em memória ao reconectar com `Last-Event-ID` ou `?last_event_id=`. Carimbos de tempo de progresso enviados em segundos por builds móveis antigos são normalizados para milissegundos.

Feeds RSS baixados suportam os filtros `?podcast_id=` e `?tag_id=` além do endpoint de token.

## Proxy de mídia, transcodificação e processamento

`/media/episodes/{id}` faz proxy de episódios não baixados com repasse de `Range` / `HEAD` / `If-Range`, filtragem SSRF/DNS, validação de redirecionamentos, timeouts e `MEDIA_PROXY_REFERER` opcional; `MEDIA_PROXY_ENABLED=false` restaura o redirecionamento 302 anterior. Com `AUDIO_TRANSCODE_ENABLED=true`, `?quality=smooth|standard|high` e `?pos=` acionam transcodificações ffmpeg em cache (`transcode/<episode_id>/...`), e `GET /api/v1/media/capabilities` informa a disponibilidade. O player web encaminha todos os episódios transmitidos por `/media/episodes/{id}` para que a entrega por proxy e o Voice Boost funcionem sem restrições de origem cruzada.

O processamento por podcast é configurado via `PATCH /api/v1/podcasts/{id}/processing` (`processing_mode`, `processed_feed_only`, `skip_segments_enabled` e filtros `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days`). Segmentos de pulo aprendidos são gerenciados por `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (desativado por dois usuários distintos ou um admin) e `GET /api/v1/episodes/{id}/skip-segments`, que mescla capítulos, SponsorBlock e segmentos aprendidos. `GET` / `POST /api/v1/episodes/{id}/summary` retorna resumos extrativos ou LLM de episódios. `POST /api/v1/episodes/{id}/cut` gera um MP3 sem anúncios em cache a partir dos segmentos de pulo ativos.

## Fontes yt-dlp, Apple Podcasts e stash

Com `YTDLP_ENABLED=true`, episódios do YouTube são baixados como áudio, URLs de vídeo único do YouTube criam inscrições de um episódio, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` adiciona vídeos mais antigos de canal ou playlist, e URLs de canais Twitch e Dailymotion são normalizadas para fontes yt-dlp `/videos`. URLs de programas do Apple Podcasts (`podcasts.apple.com/.../id...`) são resolvidas via consulta ao iTunes com `ITUNES_API_URL`. Stash ("ouvir depois") usa `stash_items` e os endpoints CRUD/retentativa `/api/v1/stash`, suporta URLs de áudio diretas ou páginas compatíveis com yt-dlp e aparece nos feeds pessoais baixados.

## Tarefas de download e análise

`POST /api/v1/jobs/{id}/cancel` cancela uma tarefa em andamento, `DELETE /api/v1/jobs` limpa tarefas concluídas, e atualizações são publicadas como eventos `jobs` no fluxo SSE. `download_events` registra downloads concluídos e com falha, e `GET /api/v1/stats/downloads` agrega por dia, podcast, cliente e feed; a página de Estatísticas mostra o histórico de downloads.

## Webhooks

Configure webhooks de saída nas Configurações para eventos como novos episódios, erros de feed ou `download_failed`, com botão de teste, assinatura HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizado e entrega multidestino `apprise_urls`.
