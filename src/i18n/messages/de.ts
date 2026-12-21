import type { Dictionary } from "./ja";

const de: Dictionary = {
  meta: {
    title: "Mion — Selbstgehosteter Podcast-Server",
    description:
      "Ein einfacher, funktionsreicher selbstgehosteter Podcast-Server auf Basis von Rust (Laravel for Rust), SvelteKit und Docker. Unterstützt 11 Sprachen, Offline-Wiedergabe, Hörstatistiken, OPML und API-Schlüsselverwaltung.",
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
          "Abonniere direkt per RSS-URL oder entdecke Sendungen über Verzeichnisse und Ranglisten nach Land und Sprache. Organisiere mit Kategorien, Tags und Favoriten und importiere/exportiere OPML.",
        tags: ["RSS", "Ranglisten", "OPML"],
      },
      {
        title: "Komfortables Hören",
        description:
          "Wiedergabegeschwindigkeit, Intro-/Outro-Überspringen, automatisches Zurückspulen beim Fortsetzen, Kapitel, Sleep-Timer (auch Stopp nach dieser Folge), Stimmverstärkung und Tastenkürzel.",
        tags: ["Geschwindigkeit", "Überspringen", "Kapitel"],
      },
      {
        title: "Warteschlange & Playlists",
        description:
          "Stapel Folgen für die fortlaufende Wiedergabe. Füge Sammlungen zu Playlists hinzu und aktiviere pro Sendung „Neue Folgen automatisch zur Warteschlange hinzufügen“, um deinen täglichen Hörfluss zu automatisieren.",
        tags: ["Fortlaufende Wiedergabe", "Auto-Warteschlange"],
      },
      {
        title: "Offline & Automatisierung",
        description:
          "Speichere Folgen offline auf deinem Gerät und synchronisiere den Wiedergabefortschritt. Die serverseitige Wartung übernimmt Feed-Aktualisierungen, automatische Downloads neuer Folgen und Speicherbereinigung.",
        tags: ["Service Worker", "Auto-Download"],
      },
      {
        title: "Hörstatistiken & Jahresrückblick",
        description:
          "Visualisiere die gesamte Hörzeit, Aktivitäts-Heatmaps, die längste Serie, durch schnellere Wiedergabe und Überspringen gesparte Zeit, Muster nach Wochentag und Tageszeit sowie einen jährlichen Jahresrückblick.",
        tags: ["Heatmap", "Jahresübersicht"],
      },
      {
        title: "Mehrere Geräte & 11 Sprachen",
        description:
          "API-Schlüsselverwaltung, die Schlüssel nur einmal im Klartext anzeigt, plus OpenAPI-Spezifikation für externe und mobile Clients. Wechsle zwischen 11 UI-Sprachen (u. a. Japanisch und Englisch) und hellem/dunklem Design.",
        tags: ["API-Schlüssel", "11 Sprachen", "OpenAPI"],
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
    languagesTitle: "In 11 Sprachen verfügbar",
    languagesDescription: "Die Anzeigesprache lässt sich jederzeit in den Einstellungen wechseln.",
  },
  architecture: {
    eyebrow: "Architektur",
    heading: "Einfache Struktur, für lange Nutzung gemacht.",
    description:
      "Das Repository trennt Backend, Web-Frontend und Docker-Konfiguration übersichtlich voneinander.",
    details: [
      "Ein leichtgewichtiges, schnelles Rust-Backend für Authentifizierung, RSS-Abruf, Downloads, Statistiken und OpenAPI-Spezifikation.",
      "Eine schnelle SPA, gebaut mit adapter-static. Unterstützt Offline-Speicherung und artwork-abhängige Theme-Darstellung.",
      "Mehrstufige Builds und persistente Volumes (mion-db / mion-media) machen das Selbsthosten unkompliziert.",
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
