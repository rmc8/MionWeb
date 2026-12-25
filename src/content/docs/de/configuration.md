---
title: Konfiguration
description: Umgebungsvariablen, OIDC/MFA-Authentifizierung, S3-kompatiblen Speicher, Transkription und semantische Suche konfigurieren.
section: Guide
order: 3
---

Das meiste Verhalten von Mion wird über Umgebungsvariablen und Servereinstellungen in der App gesteuert.

## Zentrale Umgebungsvariablen

- `APP_KEY`: Zufälliger 32-Byte-Schlüssel im Format `base64:...` (in der Produktion erforderlich). Verschlüsselt auch gespeicherte Server-Geheimnisse (API-Schlüssel, VAPID-Privatschlüssel, Webhook-Geheimnis und SMTP-Passwort) mit `enc:v1:` Encrypt-then-MAC; ältere Klartextwerte bleiben lesbar.
- `TZ`: Zeitzonen-Kennung (z. B. `UTC` oder `Asia/Tokyo`).
- `SERVER_HOST`: Bind-Adresse (Standard `0.0.0.0` in Docker-Images).
- `SERVER_PORT`: Listen-Port (Standard `8000` in Docker-Images).
- `APP_URL`: Öffentliche Basis-URL der Instanz (z. B. `https://mion.example.com`).
- `DATABASE_URL`: SQLite-Verbindungszeichenfolge (der Standardwert in Docker zeigt auf `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Fallback-Intervall für den integrierten Wartungs-Scheduler (mindestens `60`). Normalerweise wird `refresh_interval_minutes` (15–1440 Min.) aus den Einstellungen ohne Neustart übernommen; diese Umgebungsvariable wird bei `0` verwendet.
- `MAX_PARALLEL_DOWNLOADS`: Maximale gleichzeitige Folgen-Downloads (Standard `2`). Weitere Downloads warten auf einen freien Platz; wenn nicht genug Speicherplatz frei ist, wird der Download mit `507 INSUFFICIENT_STORAGE` abgelehnt.

## Sicherheit & URL-Abruf

- `ALLOW_PRIVATE_URLS`: Nur auf `true` setzen, wenn du Loopback-/private Dienste erreichen musst (etwa lokales Ollama oder Qdrant). Ausgehende HTTP-Clients blockieren ansonsten private und reservierte IP-Bereiche, um SSRF zu verhindern.

## Authentifizierung (OIDC & MFA)

- OIDC-SSO (Authorization Code + PKCE S256) mit Signaturprüfung der ID-Tokens per JWKS, Prüfung von `iss` / `aud` / `exp` / `nonce` und Bindung der Konten an `users.oidc_sub` (eine Zuordnung bestehender Konten nur per E-Mail findet nicht statt)
- TOTP-Zwei-Faktor-Authentifizierung (mit Replay-Schutz)
- Passkeys (WebAuthn ES256) für passwortlose Anmeldung, verwaltet unter Einstellungen → Sicherheit
- SMTP-Passwort-Reset (`AUTH PLAIN`, reiner Rust-Client, `POST /api/v1/settings/smtp/test`, `POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`)
- Einmalige API-Schlüssel (kontogebunden, genutzt von MCP / externen Tools)
- Optionale Authentifizierung per Reverse-Proxy-Header (`PROXY_AUTH_ENABLED=true`; Headername über `PROXY_AUTH_HEADER`, Standard `x-forwarded-user`). Nur hinter einem vertrauenswürdigen Proxy aktivieren, der clientseitige Identitätsheader entfernt.

## Speicher & Medien

Mion speichert heruntergeladene Audiodateien standardmäßig lokal und unterstützt S3-kompatiblen Objektspeicher (über `object_store`), um Mediendateien auszulagern. Downloads benötigen mindestens 16 MB freien Speicher auf dem Medienvolume und prüfen vor dem Schreiben die angekündigte Dateigröße. Konfiguriere Speicher-Bereinigungsrichtlinien in den Einstellungen, um die Festplattennutzung zu begrenzen.

Wenn ein Feed kein Coverbild hat, sucht Mion auf der Website des Podcasts (`apple-touch-icon`, JSON-LD-Logo, `og:image`, größtes Icon, dann `/favicon.ico`) höchstens einmal pro Tag und Podcast, beschränkt auf den gleichen Host oder öffentliche Hosts; vorhandene Cover bleiben erhalten, wenn nichts gefunden wird.

## Browser-Push-Benachrichtigungen

Browser-Push-Benachrichtigungen verwenden die Web Push API. Bei der ersten Nutzung erzeugt Mion ein VAPID-Schlüsselpaar und speichert es in `server_settings.json`. Stelle Mion über HTTPS bereit (oder greife über `localhost` darauf zu), damit Browser Push-Abonnements von Service Workern zulassen. Aktiviere danach Benachrichtigungen für jedes abonnierte Programm und jeden gefolgten Host unter Einstellungen → Benachrichtigungen.

## Transkription & semantische Suche

Die optionale Transkription von Folgen ermöglicht die Volltextsuche über Transkripte. In den Einstellungen kannst du zwischen den Suchmodi **Hybrid**, **Semantisch** und **Stichwort** wechseln und bei Bedarf einen Neuaufbau des Embedding-Index auslösen.
