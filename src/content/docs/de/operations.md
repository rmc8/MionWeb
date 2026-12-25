---
title: Betrieb
description: Wartungs-Scheduler, Datenbankmigrationen, Backups, Sicherheitshinweise und Fehlerbehebung.
section: Operations
order: 5
---

Mion ist auf einen wartungsarmen Betrieb beim Selbsthosten in Docker ausgelegt. Beide Runtime-Images definieren einen `HEALTHCHECK`, der alle 30 Sekunden `/up` abfragt.

## Integrierter Wartungs-Scheduler

`mion-server` führt regelmäßige Wartung im Hauptprozess aus (`POLL_INTERVAL_SECONDS`, mindestens `60` Sekunden). Er erledigt:

- RSS-Feed-Aktualisierungen
- Automatische Downloads von Folgen
- Automatisches Einreihen neuer Folgen entsprechend der Auto-Queue-Einstellung des jeweiligen Podcasts
- Web-Push-Benachrichtigungen zu neuen Folgen an Abonnenten und gefolgte Hosts
- Speicher-Bereinigungsrichtlinien

RSS-Aktualisierungen verwenden adaptive Intervalle pro Podcast (`podcasts.fetch_interval_seconds`, 1–24 Stunden aus dem letzten Veröffentlichungsrhythmus). Der Scheduler überspringt Feeds, deren `next_fetch_at` in der Zukunft liegt, und beim Öffnen einer Podcast-Seite werden Feeds aktualisiert, deren letzter Abruf über eine Stunde zurückliegt (`refreshing` in der Antwort).

Ein externer Cronjob ist nicht erforderlich.

## Datenbank & Migrationen

- Standard-Backend: SQLite im WAL-Modus (`/app/data/db/mion.sqlite`).
- Optionales Feature-Flag: `postgres` für PostgreSQL-Bereitstellungen.
- Docker-Einstiegspunkte führen ausstehende Migrationen vor dem Serverstart automatisch aus.
- v0.1.13 fügt `listening_events.client_event_id` (`0001_01_01_000037`) sowie die Tabellen `password_reset_tokens` und `passkey_credentials` (`0001_01_01_000038`) hinzu.
- v0.1.11 fügt ein eindeutiges `users.oidc_sub` (`0001_01_01_000035`) und `podcasts.fetch_interval_seconds` (`0001_01_01_000036`) hinzu; bestehende OIDC-Konten ohne `oidc_sub` werden nicht per E-Mail verknüpft.
- Hinweis zum Downgrade: Die Migration `0001_01_01_000033` in v0.1.10 führt `abs_bookmarks` in `episode_bookmarks` zusammen und entfernt die alte Tabelle. Wenn du nach dem Upgrade auf eine Version vor v0.1.10 zurückgehst, funktionieren die Audiobookshelf-Lesezeichen-Endpunkte nicht mehr.

## Überwachung & Funktionsstatus

`GET /metrics` stellt Prometheus-Metriken zu Instanzstatus, Podcast-/YouTube-Sync, Medienverbrauch und DB-Größe bereit. Admins können `GET /api/v1/system/features` oder die Funktionsstatus-Karte in den Einstellungen nutzen.

## Backups

Mion schreibt täglich einen konsistenten SQLite-Schnappschuss mit `VACUUM INTO` und bewahrt die neuesten 7 unter `<DB directory>/backups/mion-YYYYMMDD.sqlite` auf. Du kannst einen Schnappschuss auch über die Admin-API (`GET /api/v1/system/backup`) herunterladen oder die Datenbank kopieren, während der Container gestoppt ist. Speichere das Medienverzeichnis und `server_settings.json` separat.

## Reverse Proxy & Host-Header

Wenn du Mion intern über einen Proxy betreibst (etwa aus einem anderen Container), stelle sicher, dass der `Host`-Header bei Bedarf mit deiner konfigurierten Domain übereinstimmt, und leite `/api/v1/...`-Anfragen sauber weiter. Wenn `PROXY_AUTH_ENABLED=true` gesetzt ist, stelle Mion nur über einen vertrauenswürdigen Reverse-Proxy bereit, der den konfigurierten Identitätsheader überschreibt oder entfernt und direkten Clientzugriff blockiert.

## Fehlerbehebung

- **Warnung wegen fehlendem `APP_KEY`**: Setze `APP_KEY` auf einen base64-kodierten zufälligen 32-Byte-Schlüssel, bevor du den Server exponierst.
- **Berechtigungsfehler bei Bind-Mounts**: Stelle sicher, dass die gemounteten Host-Verzeichnisse für UID/GID `1000:1000` beschreibbar sind.
- **Internes Qdrant/Ollama nicht erreichbar**: Setze `ALLOW_PRIVATE_URLS=true`, wenn du auf Loopback- oder LAN-Endpunkte zeigst.
- **Wiedergabefehler**: Unter Einstellungen → Diagnose siehst du Serverversion, Client-Infos sowie letzte API-, Wiedergabe- und Fensterfehler und kannst die Diagnose kopieren. Der Wiedergabefehler-Dialog unterscheidet Mixed-Content-, Redirect-/CORS-/Referer-, Netzwerk- und Decodierungsfehler und bietet Wiederholen, Herunterladen und Abspielen sowie externe Player an.
- **Tastenkürzel**: Mit `?` (oder der Tastatur-Schaltfläche in der Kopfzeile) öffnest du die Kürzel für Wiedergabe, Sprung, Lesezeichen (`B`), Suche (`/`) und Hilfe.
