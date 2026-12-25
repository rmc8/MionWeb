---
title: Configurazione
description: Configura variabili d’ambiente, autenticazione OIDC/MFA, storage compatibile S3, trascrizione e ricerca semantica.
section: Guide
order: 3
---

La maggior parte del comportamento di Mion è controllata da variabili d’ambiente e impostazioni del server nell’app.

## Variabili d’ambiente principali

- `APP_KEY`: Chiave casuale da 32 byte nel formato `base64:...` (obbligatoria in produzione). Cifra anche i segreti del server (chiavi API, chiave privata VAPID, segreto webhook e password SMTP) con `enc:v1:` Encrypt-then-MAC; i valori in chiaro esistenti restano leggibili.
- `TZ`: Identificatore del fuso orario (ad esempio `UTC` o `Asia/Tokyo`).
- `SERVER_HOST`: Indirizzo di bind (predefinito `0.0.0.0` nelle immagini Docker).
- `SERVER_PORT`: Porta di ascolto (predefinita `8000` nelle immagini Docker).
- `APP_URL`: URL base pubblico dell’istanza (ad esempio `https://mion.example.com`).
- `DATABASE_URL`: Stringa di connessione SQLite (in Docker per impostazione predefinita punta a `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Intervallo di fallback dello scheduler di manutenzione integrato (minimo `60`). Normalmente `refresh_interval_minutes` (15–1440 min) dalle Impostazioni si applica senza riavvio; questa variabile è usata quando è `0`.
- `MAX_PARALLEL_DOWNLOADS`: Numero massimo di download di episodi in parallelo (predefinito `2`). I download aggiuntivi attendono uno slot e vengono rifiutati con `507 INSUFFICIENT_STORAGE` se lo spazio libero su disco non è sufficiente.

## Sicurezza e recupero degli URL

- `ALLOW_PRIVATE_URLS`: Imposta `true` solo se devi raggiungere servizi loopback/privati (come Ollama o Qdrant locali). Altrimenti i client HTTP in uscita bloccano gli intervalli IP privati e riservati per prevenire SSRF.

## Autenticazione (OIDC e MFA)

- SSO OIDC (Authorization Code + PKCE S256), con verifica delle firme degli ID token via JWKS, controlli di `iss` / `aud` / `exp` / `nonce` e associazione degli account tramite `users.oidc_sub` (nessuna corrispondenza degli account esistenti solo per email)
- Autenticazione a due fattori TOTP (con protezione da replay)
- Passkeys (WebAuthn ES256) per l’accesso senza password, gestiti in Impostazioni → Sicurezza
- Reset password via SMTP (`AUTH PLAIN`, client in puro Rust, `POST /api/v1/settings/smtp/test`, `POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`)
- Chiavi API monouso (limitate agli account utente, usate da MCP / strumenti esterni)
- Autenticazione opzionale via header di reverse proxy (`PROXY_AUTH_ENABLED=true`; nome dell’header con `PROXY_AUTH_HEADER`, predefinito `x-forwarded-user`). Abilitala solo dietro un proxy affidabile che rimuove gli header di identità inviati dal client.

## Storage e media

Mion memorizza localmente per impostazione predefinita l’audio scaricato e supporta storage di oggetti compatibile S3 (tramite `object_store`) per spostare i file multimediali. I download richiedono almeno 16 MB di spazio libero sul volume dei media e controllano la dimensione dichiarata del file prima di scrivere. Configura le politiche di pulizia dello storage nelle impostazioni per limitare l’uso del disco.

Se un feed non ha un'immagine di copertina, Mion la cerca sul sito del podcast (`apple-touch-icon`, logo JSON-LD, `og:image`, icona più grande, poi `/favicon.ico`) al massimo una volta al giorno per podcast, limitandosi allo stesso host o a host pubblici; se non trova nulla mantiene la copertina esistente.

## Notifiche push del browser

Le notifiche push del browser usano la Web Push API. Al primo utilizzo Mion genera una coppia di chiavi VAPID e la salva in `server_settings.json`. Servi Mion via HTTPS (o accedi tramite `localhost`) affinché i browser consentano le sottoscrizioni push del service worker. Poi abilita le notifiche per ogni programma sottoscritto e ogni host seguito in Impostazioni → Notifiche.

## Trascrizione e ricerca semantica

La trascrizione facoltativa degli episodi abilita la ricerca full-text nelle trascrizioni. Nelle impostazioni puoi passare tra le modalità di ricerca **Ibrida**, **Semantica** e **Per parole chiave** e avviare quando necessario la ricostruzione dell’indice degli embedding.
