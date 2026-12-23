---
title: Intégrations
description: Connectez Mion aux clients gPodder, aux agents IA MCP, à Mopidy, aux outils OpenAPI et aux webhooks.
section: Guide
order: 4
---

Mion expose plusieurs interfaces standards pour que vous puissiez écouter, automatiser et interroger votre bibliothèque depuis l’extérieur de l’interface web.

## gPodder API v2

Synchronisez abonnements, positions de lecture et appareils avec les clients de podcast compatibles gPodder. Les points de terminaison d’authentification basique sont limités en débit avec un temps de réponse égalisé pour les comptes inconnus.

## Serveur MCP intégré

Mion inclut un point de terminaison de serveur Model Context Protocol (MCP) intégré. Grâce à une clé API personnelle, les clients IA peuvent :

- Lister les podcasts, épisodes, playlists et la file de lecture
- Rechercher dans les transcriptions et lancer une recherche sémantique
- Consulter les statistiques d’écoute et gérer la file/les favoris

## Plugin Mopidy (`mopidy-mion/`)

Parcourez les podcasts, la file, les playlists et la recherche dans la bibliothèque de Mion directement depuis Mopidy. Chaque piste résout une URL de flux fraîche via `GET /api/v1/episodes/{id}/stream-url`.

## API compatible Audiobookshelf

Pointez les clients compatibles Audiobookshelf vers `https://<host>/abs`. La connexion (y compris les codes TOTP MFA), les bibliothèques, les étagères personnalisées, les éléments, la recherche, les couvertures, le téléchargement/lecture avec prise en charge de Range, la progression, les marque-pages, les collections, le CRUD des playlists, la liste/détail des séries et l’envoi de fichiers sont disponibles.

## Spécification OpenAPI

Une spécification OpenAPI est fournie avec le backend (`backend/openapi.json`) pour construire des scripts, clients ou tableaux de bord personnalisés sur `/api/v1/...`. L’interface web utilise un client typé `openapi-fetch` généré à partir de cette spécification, et `pnpm openapi:check` vérifie que chaque route du backend est documentée.

## Liens de partage publics

`POST /api/v1/episodes/{id}/shares` crée un lien public sur `/share/{token}`. Les liens n’expirent pas par défaut ; indiquez `expires_in_seconds` (60 à 2592000) pour définir une expiration. Les métadonnées publiques renvoient `expires_at: null` pour les liens sans expiration.

## Webhooks

Configurez des webhooks sortants dans les paramètres pour recevoir des notifications sur des événements comme les nouveaux épisodes ou les tâches terminées, avec un bouton de test intégré.
