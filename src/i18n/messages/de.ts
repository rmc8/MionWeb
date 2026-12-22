import type { Dictionary } from "./ja";

const de: Dictionary = {
  meta: {
    title: "Mion — Selbstgehosteter Podcast-Server",
    description:
      "Ein selbstgehosteter Podcast-Server auf Basis von Rust (Laravel for Rust), SvelteKit und Docker. Unterstützt 20 Sprachen, Offline-Wiedergabe, Smart Playlists, Podcasting 2.0, lokalen Audio-Import, Hörstatistiken, Transkription & Volltextsuche, S3-kompatiblen Speicher, OIDC/MFA, gPodder-Sync und einen integrierten MCP-Server.",
  },
  nav: {
    features: "Funktionen",
    architecture: "Architektur",
    quickstart: "Schnellstart",
    sponsor: "Unterstützen",
    github: "GitHub",
    themeToggle: "Design wechseln",
    languageLabel: "Sprache wechseln",
  },
  hero: {
    logoAlt: "Mion-Logo",
    badge: "Selbstgehosteter Podcast-Server · GPLv3",
    titleLine1: "Auf deinem eigenen Server.",
    titleLine2: "Podcasts so hören, wie du willst.",
    description:
      "ist ein selbstgehosteter Podcast-Server, gebaut mit Rust, SvelteKit und Docker. Aboverwaltung, komfortable Wiedergabe, Offline-Speicher und Hörstatistiken – alles in einer einfachen Umgebung.",
    startWithDocker: "Mit Docker starten",
    viewOnGithub: "Auf GitHub ansehen",
    preview: {
      home: "Startseite",
      connected: "Verbunden",
      latestEpisodes: "Neueste Folgen",
      playToday: "Heutige Folgen gesammelt abspielen",
      episode1Title: "Designnotizen für einen selbstgehosteten Server in Rust",
      episode1Meta: "Tech Log FM · noch 24 Min. · mit Kapiteln",
      saved: "Gespeichert",
      episode2Title:
        "Wie Offline-Wiedergabe und Fortschrittssynchronisierung funktionieren",
      episode2Meta: "Audio Craft · 38 Min. · nicht abgespielt",
      playNext: "Als Nächstes",
      episode3Title: "Ein Jahr Hörprotokoll im Rückblick",
      episode3Meta: "Daily Notes · 19 Min. · abgespielt",
      done: "Fertig",
      summaryTitle: "Hörzusammenfassung (Beispiel)",
      totalTime: "Gesamte Hörzeit · 21,6 Std. durch höhere Geschwindigkeit gespart",
      heatmapCaption: "Aktivitäts-Heatmap (illustrativ)",
      voiceBoost: "Stimmverstärkung",
      stopAfterEpisode: "Nach dieser Folge stoppen",
    },
  },
  features: {
    eyebrow: "Funktionen",
    heading: "Alles, was du zum täglichen Hören brauchst – nicht mehr, nicht weniger.",
    description:
      "Von der Entdeckung von Sendungen über Offline-Wiedergabe bis zum Jahresrückblick – alles vereint in einem selbstgehosteten Server.",
    items: [
      {
        title: "Entdecken & abonnieren",
        description:
          "Abonniere direkt per RSS-URL oder entdecke Sendungen über Verzeichnisse und Ranglisten nach Land und Sprache. Organisiere mit Kategorien, Tags, Favoriten und gespeicherten Suchen, importiere/exportiere OPML und folge Podcasting-2.0-Hosts über Shown hinweg.",
        tags: ["RSS", "Ranglisten", "OPML", "Host-Following"],
      },
      {
        title: "Komfortables Hören",
        description:
          "Wiedergabegeschwindigkeit, Intro-/Outro- und Werbe-Überspringen, automatisches Zurückspulen beim Fortsetzen, Kapitel, anseekbare Soundbites, Sleep-Timer (auch Stopp nach dieser Folge), Stimmverstärkung, flüssiges Lauftext-Scrolling für lange Titel und Tastenkürzel.",
        tags: ["Geschwindigkeit", "Überspringen", "Kapitel"],
      },
      {
        title: "Warteschlange & Playlists",
        description:
          "Stapel Folgen für die fortlaufende Wiedergabe und füge Sammlungen zu Playlists hinzu. Sortiere Warteschlange oder Playlists per Drag & Drop um und nutze bedingungsbasierte Smart Playlists, um passende Folgen in die Warteschlange zu stellen. Aktiviere die automatische Warteschlange pro Sendung, damit neue Folgen direkt in deiner Warteschlange landen.",
        tags: ["Fortlaufende Wiedergabe", "Smart Playlists", "Drag & Drop"],
      },
      {
        title: "Offline & Automatisierung",
        description:
          "Speichere Folgen offline auf deinem Gerät und synchronisiere den Wiedergabefortschritt. Lade lokale Audiodateien oder Ordner hoch, bearbeite Podcast- und Episoden-Metadaten sowie Kapitel, nutze S3-kompatiblen Speicher, Transkription und Volltextsuche und verlasse dich auf geplante Wartung und tägliche SQLite-Backups.",
        tags: ["Service Worker", "Lokales Audio", "S3", "Volltextsuche"],
      },
      {
        title: "Hörstatistiken & Jahresrückblick",
        description:
          "Visualisiere die gesamte Hörzeit, Aktivitäts-Heatmaps, die längste Serie, durch schnellere Wiedergabe und Überspringen gesparte Zeit, Muster nach Wochentag und Tageszeit sowie einen jährlichen Jahresrückblick.",
        tags: ["Heatmap", "Jahresübersicht"],
      },
      {
        title: "Mehrere Geräte & 20 Sprachen",
        description:
          "Verbinde externe, KI- und mobile Clients mit OIDC (PKCE S256) SSO, TOTP-MFA, einmaligen API-Schlüsseln, gPodder-API-v2-Sync, einem integrierten MCP-Server und einer OpenAPI-Spezifikation. Wechsle zwischen 20 UI-Sprachen und hellem/dunklem Design.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Tastenkürzel",
    shortcutsDescription: "Auch am Desktop lässt sich alles direkt per Tastatur steuern.",
    shortcuts: [
      "Wiedergabe / Pause",
      "−15 s / +30 s springen",
      "Stummschaltung umschalten",
      "Wiedergabegeschwindigkeit anpassen",
    ],
    languagesTitle: "In 20 Sprachen verfügbar",
    languagesDescription: "Die Anzeigesprache lässt sich jederzeit in den Einstellungen wechseln.",
  },
  architecture: {
    eyebrow: "Architektur",
    heading: "Einfache Struktur, für lange Nutzung gemacht.",
    description:
      "Das Repository trennt Backend, Web-Frontend und Docker-Konfiguration übersichtlich voneinander.",
    details: [
      "Ein leichtgewichtiges, schnelles Rust-Backend für Authentifizierung (OIDC/MFA), RSS-Abruf, Transkription/Volltextsuche, S3-Speicher, gPodder-Sync, MCP-Server und OpenAPI-Spezifikation.",
      "Eine schnelle SPA, gebaut mit adapter-static. Unterstützt Offline-Speicherung, artwork-abhängige Themes und Lauftext-Titel.",
      "Multi-Arch linux/amd64- und linux/arm64-Docker-Images auf GHCR für schlankes Selbsthosten auf Apple Silicon Macs und Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Schnellstart",
    heading: "Mit Docker sofort starten.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " ist enthalten, sodass du Datenbank und Medien inklusive dauerhafter Speicherung mit einem Befehl startest.",
    setupNote:
      "Beim ersten Besuch öffnet sich eine Einrichtungsseite zum Erstellen eines Administratorkontos, danach kannst du sofort RSS-Feeds abonnieren.",
    openRepo: "Repository öffnen",
    readReadme: "README lesen",
    composeLabel: "Docker Compose (empfohlen)",
    localDevLabel: "Lokale Entwicklung (Backend / Web)",
    copy: "Kopieren",
    copied: "Kopiert",
    copyFailed: "Fehlgeschlagen",
  },
  sponsor: {
    eyebrow: "Unterstützen",
    heading: "Entwicklung unterstützen",
    description:
      "Mion ist ein Open-Source-Projekt unter der GPLv3-Lizenz. Wenn es dir gefällt, kannst du die Entwicklung über die folgenden Plattformen unterstützen.",
    descriptions: [
      "Unterstütze die Entwicklung über GitHub – einmalig oder regelmäßig.",
      "Gib dem Entwickler einen Kaffee aus – jeder Betrag hilft.",
      "Sende Unterstützung mit einer Nachricht aus Japan.",
      "Sieh dir den Quellcode an, melde Issues oder unterstütze mit einem Stern.",
    ],
  },
  footer: {
    license: "GPLv3-Lizenz",
  },
};

export default de;
