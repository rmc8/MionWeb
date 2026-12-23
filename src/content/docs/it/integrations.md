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
- Gestire segnalibri degli episodi, playlist, playlist intelligenti, stato di riproduzione e archiviazione della inbox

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

## Webhook

Configura i webhook in uscita nelle impostazioni per ricevere notifiche su eventi come nuovi episodi o lavori completati, con un pulsante di test integrato.
