---
title: Integrazioni
description: Collega Mion a client gPodder, agenti IA MCP, Mopidy, strumenti OpenAPI e webhook.
section: Guide
order: 4
---

Mion espone diverse interfacce standard per ascoltare, automatizzare e interrogare la tua libreria dall’esterno dell’interfaccia web.

## gPodder API v2

Sincronizza abbonamenti, posizioni di riproduzione e dispositivi con client podcast compatibili gPodder. Gli endpoint di autenticazione Basic sono soggetti a rate limit con equalizzazione dei tempi per gli account sconosciuti.

## Server MCP integrato

Mion include un endpoint server Model Context Protocol (MCP) integrato. Usando una chiave API personale, i client IA possono:

- Elencare podcast, episodi, playlist e la coda di riproduzione
- Cercare nelle trascrizioni ed eseguire ricerche semantiche
- Consultare le statistiche di ascolto e gestire coda/preferiti
- Gestire segnalibri degli episodi, playlist (`update_playlist`, `reorder_playlist`), playlist intelligenti (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), stato di riproduzione e archiviazione della inbox
- Gestire gli host seguiti (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), forzare l'aggiornamento dei feed con `refresh_podcast` (`force`) e leggere `persons` di Podcasting 2.0 da `list_podcasts` e `get_episode`

## Plugin Mopidy (`mopidy-mion/`)

Sfoglia podcast, coda, playlist e ricerca nella libreria di Mion direttamente da Mopidy. Ogni traccia risolve un nuovo URL di stream del player tramite `GET /api/v1/episodes/{id}/stream-url`.

## API compatibile con Audiobookshelf

Punta i client compatibili Audiobookshelf a `https://<host>/abs`. Sono disponibili login (inclusi codici TOTP MFA), librerie, scaffali personalizzati, elementi, ricerca, copertine, download/riproduzione con supporto Range, progressi, segnalibri, raccolte, CRUD delle playlist, elenco/dettagli delle serie e upload. Gli endpoint dei segnalibri condividono `episode_bookmarks` con i segnalibri nativi di Mion.

## Specifica OpenAPI

Una specifica OpenAPI è inclusa nel backend (`backend/openapi.json`) per creare script, client o dashboard personalizzati su `/api/v1/...`. L’interfaccia web usa un client tipizzato `openapi-fetch` generato da questa specifica, e `pnpm openapi:check` verifica che ogni route del backend sia documentata.

## Link pubblici per la condivisione

`POST /api/v1/episodes/{id}/shares` crea un link pubblico su `/share/{token}`. I link non scadono per impostazione predefinita; specifica `expires_in_seconds` (da 60 a 2592000) per impostare una scadenza. I metadati pubblici restituiscono `expires_at: null` per i link senza scadenza.

## Segnalibri degli episodi

`GET /api/v1/bookmarks` elenca i segnalibri di tutti gli episodi. `/api/v1/episodes/{id}/bookmarks` supporta elenco, creazione, modifica delle note ed eliminazione dei segnalibri di un episodio. `POST /api/v1/bookmarks/import` importa i segnalibri dal JSON esportato nella pagina `/bookmarks`, abbinando gli episodi per GUID o ID.

## Tendenze Podcast Index

Con le credenziali Podcast Index configurate, `GET /api/v1/podcasts/podcastindex/trending` restituisce i podcast di tendenza; `lang`, `cat` e `limit` sono facoltativi. Scopri include una scheda Tendenze.

## Upgrade dei feed a HTTPS

`GET /api/v1/podcasts/https-upgrades` elenca i feed HTTP sottoscritti la cui variante HTTPS serve un feed valido (i risultati sono memorizzati per un giorno). `POST /api/v1/podcasts/{id}/upgrade-url` passa un podcast a quell'URL. Le anteprime di Scopri includono suggerimenti `https_url` e l'elenco Podcast offre l'azione di passaggio a HTTPS.

## Passaggio a un lettore esterno

`POST /api/v1/episodes/{id}/external-url` restituisce un URL firmato del media valido per un'ora. `GET /api/v1/external/media/{episode_id}?token=...` trasmette l'episodio con supporto Range senza chiave API; il token è limitato all'utente e all'episodio. Menu e pagine degli episodi offrono «Apri in un lettore esterno». Gli episodi YouTube sono esclusi.

## Associazione mobile (MionMobile)

La creazione di una chiave API nelle Impostazioni mostra l'URL del server e un codice QR che codifica `mion://pair?url=...&api_key=...` per la scansione da parte di MionMobile. L'URL del server usa l'origine corrente e `BASE_PATH`.

## API di sincronizzazione bidirezionale

MionMobile e altri client possono usare `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (con deduplicazione `client_event_id`) e `GET /api/v1/progress` (con `server_time_ms` per compensare lo scarto dell’orologio).

## Webhook

Configura i webhook in uscita nelle impostazioni per eventi come nuovi episodi, errori di feed o `download_failed`, con pulsante di test, firma HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizzato e invio multi-destinazione `apprise_urls`.
