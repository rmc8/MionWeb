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

## Mopidy-Plugin (`mopidy-mion/`)

Durchsuche Mion-Podcasts, Warteschlange, Playlists und die Bibliothekssuche direkt aus Mopidy. Jeder Track löst über `GET /api/v1/episodes/{id}/stream-url` eine frische Player-Stream-URL auf.

## Audiobookshelf-kompatible API

Richte Audiobookshelf-kompatible Clients auf `https://<host>/abs`. Login (einschließlich TOTP-MFA-Codes), Bibliotheken, personalisierte Regale, Einträge, Suche, Cover, Download/Wiedergabe mit Range-Unterstützung, Fortschritt, Lesezeichen, Sammlungen, Playlist-CRUD, Serienauflistung/-details und Upload stehen zur Verfügung.

## OpenAPI-Spezifikation

Eine OpenAPI-Spezifikation liegt dem Backend bei (`backend/openapi.json`), um eigene Skripte, Clients oder Dashboards gegen `/api/v1/...` zu bauen. Die Web-Oberfläche verwendet einen aus dieser Spezifikation generierten typisierten Client mit `openapi-fetch`, und `pnpm openapi:check` prüft, dass jede Backend-Route dokumentiert ist.

## Öffentliche Freigabelinks

`POST /api/v1/episodes/{id}/shares` erstellt einen öffentlichen Link unter `/share/{token}`. Links laufen standardmäßig nicht ab; mit `expires_in_seconds` (60 bis 2592000) legst du ein Ablaufdatum fest. Öffentliche Metadaten geben für Links ohne Ablaufdatum `expires_at: null` zurück.

## Webhooks

Konfiguriere ausgehende Webhooks in den Einstellungen, um Benachrichtigungen zu Ereignissen wie neuen Folgen oder abgeschlossenen Aufträgen zu erhalten – mit integriertem Testbutton.
