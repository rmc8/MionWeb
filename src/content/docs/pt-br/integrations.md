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

## Plugin Mopidy (`mopidy-mion/`)

Navegue pelos podcasts, fila, playlists e busca da biblioteca do Mion diretamente pelo Mopidy. Cada faixa resolve uma URL de stream nova do player via `GET /api/v1/episodes/{id}/stream-url`.

## API compatível com Audiobookshelf

Aponte clientes compatíveis com Audiobookshelf para `https://<host>/abs`. Estão disponíveis login (incluindo códigos TOTP MFA), bibliotecas, prateleiras personalizadas, itens, busca, capas, download/reprodução com suporte a Range, progresso, marcadores, coleções, CRUD de playlists, listagem/detalhes de séries e upload.

## Especificação OpenAPI

Uma especificação OpenAPI está incluída no backend (`backend/openapi.json`) para criar scripts, clientes ou dashboards personalizados para `/api/v1/...`.

## Webhooks

Configure webhooks de saída nas Configurações para receber notificações de eventos como novos episódios ou tarefas concluídas, com um botão de teste integrado.
