---
title: Integrationen
description: Mion mit gPodder-Clients, MCP-KI-Agenten, Mopidy, OpenAPI-Tools und Webhooks verbinden.
section: Guide
order: 4
---

Mion stellt mehrere Standard-Schnittstellen bereit, damit du deine Bibliothek auch außerhalb der Web-Oberfläche abspielen, automatisieren und abfragen kannst.

## gPodder API v2

Synchronisiere Abonnements, Wiedergabepositionen und Geräte mit gPodder-kompatiblen Podcast-Clients. Die Basic-Auth-Endpunkte sind ratenbegrenzt und gleichen die Antwortzeiten für unbekannte Konten aus.

## Integrierter MCP-Server

Mion enthält einen integrierten Server-Endpunkt für das Model Context Protocol (MCP). Mit einem persönlichen API-Schlüssel können KI-Clients:

- Podcasts, Folgen, Playlists und die Wiedergabe-Warteschlange auflisten
- Transkripte durchsuchen und semantische Suche ausführen
- Hörstatistiken einsehen sowie Warteschlange und Favoriten verwalten
- Folgen-Lesezeichen, Playlists (`update_playlist`, `reorder_playlist`), intelligente Playlists (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), Wiedergabestatus und Posteingangs-Archivierung verwalten
- Gefolgte Hosts verwalten (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), Feed-Aktualisierungen mit `refresh_podcast` (`force`) erzwingen und Podcasting-2.0-`persons` über `list_podcasts` und `get_episode` lesen

## Mopidy-Plugin (`mopidy-mion/`)

Durchsuche Mion-Podcasts, Warteschlange, Playlists und die Bibliothekssuche direkt aus Mopidy. Jeder Track löst über `GET /api/v1/episodes/{id}/stream-url` eine frische Player-Stream-URL auf.

## Audiobookshelf-kompatible API

Richte Audiobookshelf-kompatible Clients auf `https://<host>/abs`. Login (einschließlich TOTP-MFA-Codes), Bibliotheken, personalisierte Regale, Einträge, Suche, Cover, Download/Wiedergabe mit Range-Unterstützung, Fortschritt, Lesezeichen, Sammlungen, Playlist-CRUD, Serienauflistung/-details und Upload stehen zur Verfügung. Lesezeichen-Endpunkte teilen sich `episode_bookmarks` mit den nativen Lesezeichen von Mion.

## OpenAPI-Spezifikation

Eine OpenAPI-Spezifikation liegt dem Backend bei (`backend/openapi.json`), um eigene Skripte, Clients oder Dashboards gegen `/api/v1/...` zu bauen. Die Web-Oberfläche verwendet einen aus dieser Spezifikation generierten typisierten Client mit `openapi-fetch`, und `pnpm openapi:check` prüft, dass jede Backend-Route dokumentiert ist.

## Öffentliche Freigabelinks

`POST /api/v1/episodes/{id}/shares` erstellt einen öffentlichen Link unter `/share/{token}`. Links laufen standardmäßig nicht ab; mit `expires_in_seconds` (60 bis 2592000) legst du ein Ablaufdatum fest. Öffentliche Metadaten geben für Links ohne Ablaufdatum `expires_at: null` zurück.

## Folgen-Lesezeichen

`GET /api/v1/bookmarks` listet Lesezeichen über alle Folgen hinweg auf. `/api/v1/episodes/{id}/bookmarks` unterstützt Auflisten, Erstellen, Bearbeiten von Notizen und Löschen von Lesezeichen einer Folge. `POST /api/v1/bookmarks/import` importiert Lesezeichen aus JSON, das auf der Seite `/bookmarks` exportiert wurde, und ordnet Folgen anhand von GUID oder ID zu.

## Podcast-Index-Trends

Mit konfigurierten Podcast-Index-Zugangsdaten liefert `GET /api/v1/podcasts/podcastindex/trending` angesagte Podcasts; `lang`, `cat` und `limit` sind optional. Entdecken enthält einen Trending-Tab.

## HTTPS-Feed-Upgrades

`GET /api/v1/podcasts/https-upgrades` listet abonnierte HTTP-Feeds, deren HTTPS-Variante einen gültigen Feed liefert (Ergebnisse werden einen Tag lang zwischengespeichert). `POST /api/v1/podcasts/{id}/upgrade-url` stellt einen Podcast darauf um. Entdecken-Vorschauen enthalten `https_url`-Vorschläge, und die Podcast-Liste bietet eine Aktion zum Umstellen auf HTTPS.

## Übergabe an externe Player

`POST /api/v1/episodes/{id}/external-url` liefert eine signierte Medien-URL mit einer Stunde Gültigkeit. `GET /api/v1/external/media/{episode_id}?token=...` liefert den Stream mit Range-Unterstützung ohne API-Schlüssel; das Token ist auf Benutzer und Folge beschränkt. Folgenmenüs und -seiten bieten „In externem Player öffnen“. YouTube-Folgen sind ausgeschlossen.

## Mobile-Kopplung (MionMobile)

Beim Erstellen eines API-Schlüssels in den Einstellungen werden die Server-URL und ein QR-Code für `mion://pair?url=...&api_key=...` angezeigt, den MionMobile scannt. Die Server-URL verwendet den aktuellen Ursprung und `BASE_PATH`.

## Bidirektionale Sync-API

MionMobile und andere Sync-Clients können `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (mit `client_event_id`-Deduplizierung) und `GET /api/v1/progress` (inkl. `server_time_ms` zur Zeitabweichungskorrektur) nutzen.

## Webhooks

Konfiguriere ausgehende Webhooks in den Einstellungen für Ereignisse wie neue Folgen, Feed-Fehler oder `download_failed` – mit Testbutton, optionaler HMAC-SHA256-Signatur (`X-Mion-Timestamp` / `X-Mion-Signature`), benutzerdefiniertem `webhook_payload_template` und `apprise_urls` für mehrere Ziele.
