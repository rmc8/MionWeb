---
title: Integrationen
description: Mion mit gPodder-Clients, MCP-KI-Agenten, Mopidy, OpenAPI-Tools und Webhooks verbinden.
section: Guide
order: 4
---

Mion stellt mehrere Standard-Schnittstellen bereit, damit du deine Bibliothek auch außerhalb der Web-Oberfläche abspielen, automatisieren und abfragen kannst.

## gPodder API v2

Synchronisiere Abonnements, Wiedergabepositionen, Geräte, Einstellungen, Favoriten, Kapitel, Listen und kombinierte Geräte-Updates mit gPodder-kompatiblen Podcast-Clients (z. B. AntennaPod und Kasts). Die Basic-Auth-Endpunkte sind ratenbegrenzt und gleichen die Antwortzeiten für unbekannte Konten aus. Favoriten lassen sich idempotent über `DELETE /api/2/favorites/{username}` entfernen, Geräte melden `last_sync_at`, und Nextcloud-gPodder-Sync-Clients können die Aliase unter `/index.php/apps/gpoddersync/...` nutzen.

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

Seit v0.2.0 gibt es Einmal-Kopplungscodes: `POST /api/v1/pairing/codes` stellt einen 10 Minuten gültigen Einmalcode aus (neben dem direkten Schlüssel für ältere MionMobile-Builds angezeigt), und das nicht authentifizierte, ratenbegrenzte `POST /api/v1/pairing/exchange` tauscht ihn gegen einen API-Schlüssel mit Scope `mobile`. `POST /api/v1/api-keys` akzeptiert einen expliziten `scope` (`full` oder `mobile`); Schlüssel mit Scope `mobile` agieren auch bei Admin- oder Manager-Konten als normale Benutzer und können keine API-Schlüssel verwalten. Schlüssel rotierst du mit `POST /api/v1/auth/api-key/rotate` (aktueller Schlüssel) oder `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` liefert `api_version` und `capabilities`, sodass Clients keine Versionsstrings parsen müssen. API-Schlüssel können mit `expires_in_days` (1–3650; `0` oder weggelassen = unbegrenzt) eine Laufzeit erhalten; die Liste enthält `expires_at`, abgelaufene Schlüssel werden bei API-, Download-Feed- und gPodder-Authentifizierung abgelehnt, die Rotation behält die verbleibende Laufzeit, und widerrufene Schlüssel verschwinden nach 24 Stunden aus `GET /api/v1/api-keys`. Die OIDC-Anmeldung rotiert den vorhandenen Schlüssel `SSO: <provider>`, statt jedes Mal einen neuen anzulegen.

## Bidirektionale Sync-API

MionMobile und andere Sync-Clients können `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (mit `client_event_id`-Deduplizierung) und `GET /api/v1/progress` (inkl. `server_time_ms` zur Zeitabweichungskorrektur) nutzen. Fortschritts-Updates akzeptieren einen Idempotenzschlüssel über `update_id` (Aliase `id`, `client_event_id`) und liefern bei Wiederholungen das gespeicherte Ergebnis mit `duplicate: true`. `GET /api/v1/sync/events` streamt SSE-Ereignisse mit Ereignis-IDs und spielt verpasste Ereignisse aus einem Speicherpuffer ab, wenn der Client mit `Last-Event-ID` oder `?last_event_id=` erneut verbindet. In Sekunden gesendete Fortschritts-Zeitstempel älterer mobiler Builds werden auf Millisekunden normalisiert.

Heruntergeladene RSS-Feeds unterstützen zusätzlich zum Token-Endpunkt `?podcast_id=`- und `?tag_id=`-Filter.

## Medienproxy, Transkodierung und Verarbeitung

`/media/episodes/{id}` proxied nicht heruntergeladene Folgen mit `Range` / `HEAD` / `If-Range`-Durchleitung, SSRF-/DNS-Prüfung, Redirect-Validierung, Timeouts und optionalem `MEDIA_PROXY_REFERER`; `MEDIA_PROXY_ENABLED=false` stellt die alte 302-Weiterleitung wieder her. Mit `AUDIO_TRANSCODE_ENABLED=true` lösen `?quality=smooth|standard|high` und `?pos=` zwischengespeicherte ffmpeg-Transkodierungen (`transcode/<episode_id>/...`) aus, und `GET /api/v1/media/capabilities` meldet die Verfügbarkeit. Der Web-Player leitet alle gestreamten Folgen über `/media/episodes/{id}`, damit Proxy-Zustellung und Voice Boost ohne Cross-Origin-Beschränkungen funktionieren.

Die Verarbeitung pro Podcast wird mit `PATCH /api/v1/podcasts/{id}/processing` konfiguriert (`processing_mode`, `processed_feed_only`, `skip_segments_enabled` sowie `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days`). Gelernte Skip-Segmente verwaltest du über `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (deaktiviert durch zwei verschiedene Benutzer oder einen Admin) und `GET /api/v1/episodes/{id}/skip-segments`, das Kapitel, SponsorBlock und gelernte Segmente zusammenführt. `GET` / `POST /api/v1/episodes/{id}/summary` liefert extraktive oder LLM-Episodenzusammenfassungen. `POST /api/v1/episodes/{id}/cut` erzeugt aus aktiven Skip-Segmenten eine zwischengespeicherte werbefreie MP3.

## yt-dlp-Quellen, Apple Podcasts und Stash

Mit `YTDLP_ENABLED=true` werden YouTube-Folgen als Audio heruntergeladen, Einzelvideo-YouTube-URLs erstellen Ein-Episoden-Abos, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` ergänzt ältere Kanal- oder Playlist-Videos, und Twitch- sowie Dailymotion-Kanal-URLs werden zu `/videos`-yt-dlp-Quellen normalisiert. Apple-Podcasts-Sendungs-URLs (`podcasts.apple.com/.../id...`) werden über den iTunes-Lookup mit `ITUNES_API_URL` aufgelöst. Stash („später hören“) nutzt `stash_items` und die `/api/v1/stash`-CRUD-/Wiederholungsendpunkte, unterstützt direkte Audio-URLs oder yt-dlp-Seiten und erscheint in persönlichen Download-Feeds.

## Download-Jobs & Analyse

`POST /api/v1/jobs/{id}/cancel` bricht einen laufenden Download-Job ab, `DELETE /api/v1/jobs` löscht abgeschlossene Jobs, und Job-Updates werden als `jobs`-Ereignisse über den SSE-Sync-Stream veröffentlicht. `download_events` zeichnet abgeschlossene und fehlgeschlagene Downloads auf, und `GET /api/v1/stats/downloads` aggregiert nach Tag, Podcast, Client und Feed; die Statistikseite zeigt den Download-Verlauf.

## Webhooks

Konfiguriere ausgehende Webhooks in den Einstellungen für Ereignisse wie neue Folgen, Feed-Fehler oder `download_failed` – mit Testbutton, optionaler HMAC-SHA256-Signatur (`X-Mion-Timestamp` / `X-Mion-Signature`), benutzerdefiniertem `webhook_payload_template` und `apprise_urls` für mehrere Ziele.
