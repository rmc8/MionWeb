import type { Dictionary } from "./ja";

const it: Dictionary = {
  meta: {
    title: "Mion — Server podcast self-hosted",
    description:
      "Un server podcast self-hosted semplice e ricco di funzioni, realizzato con Rust (Laravel for Rust), SvelteKit e Docker. Supporta 11 lingue, riproduzione offline, statistiche di ascolto, trascrizione e ricerca full-text, storage S3, OIDC/MFA, sync gPodder e server MCP integrato.",
  },
  nav: {
    features: "Funzionalità",
    architecture: "Architettura",
    quickstart: "Avvio rapido",
    sponsor: "Sostieni",
    github: "GitHub",
    themeToggle: "Cambia tema",
    languageLabel: "Cambia lingua",
  },
  hero: {
    logoAlt: "Logo di Mion",
    badge: "Server podcast self-hosted · GPLv3",
    titleLine1: "Sul tuo server,",
    titleLine2: "ascolta i podcast con libertà.",
    description:
      "è un server podcast self-hosted realizzato con Rust, SvelteKit e Docker. Gestisci gli abbonamenti, ascolta in modo confortevole, salva gli episodi offline e consulta le statistiche di ascolto, tutto in un unico ambiente semplice.",
    startWithDocker: "Inizia con Docker",
    viewOnGithub: "Vedi su GitHub",
    preview: {
      home: "Home",
      connected: "Connesso",
      latestEpisodes: "Ultimi episodi",
      playToday: "Riproduci insieme gli episodi di oggi",
      episode1Title: "Appunti di design per un server self-hosted in Rust",
      episode1Meta: "Tech Log FM · 24 min rimanenti · con capitoli",
      saved: "Salvato",
      episode2Title:
        "Come funzionano riproduzione offline e sincronizzazione dei progressi",
      episode2Meta: "Audio Craft · 38 min · non riprodotto",
      playNext: "Riproduci dopo",
      episode3Title: "Un anno di cronologia di ascolto in retrospettiva",
      episode3Meta: "Daily Notes · 19 min · riprodotto",
      done: "Completato",
      summaryTitle: "Riepilogo ascolti (esempio)",
      totalTime: "Tempo di ascolto totale · 21,6 h risparmiate con la velocità",
      heatmapCaption: "Mappa di calore delle attività (illustrativa)",
      voiceBoost: "Voice boost",
      stopAfterEpisode: "Ferma dopo questo episodio",
    },
  },
  features: {
    eyebrow: "Funzionalità",
    heading: "Tutto il necessario per ascoltare ogni giorno, senza eccessi.",
    description:
      "Dalla scoperta dei programmi alla riproduzione offline fino al riepilogo annuale, tutto integrato in un unico server self-hosted.",
    items: [
      {
        title: "Scopri e iscriviti",
        description:
          "Iscriviti direttamente tramite URL RSS o scopri programmi da directory e classifiche per paese e lingua. Organizza con categorie, tag, preferiti e ricerche salvate, e importa/esporta OPML.",
        tags: ["RSS", "Classifiche", "OPML", "Ricerche salvate"],
      },
      {
        title: "Ascolto confortevole",
        description:
          "Riproduzione a velocità variabile, salto di intro/outro e pubblicità, riavvolgimento automatico alla ripresa, capitoli, timer di spegnimento (anche stop dopo questo episodio), voice boost, scorrimento fluido per titoli lunghi e scorciatoie da tastiera.",
        tags: ["Velocità", "Salto", "Capitoli"],
      },
      {
        title: "Coda e playlist",
        description:
          "Accoda episodi da ascoltare per la riproduzione continua. Aggiungi gruppi alle playlist e attiva per programma «aggiungi automaticamente i nuovi episodi alla coda» per automatizzare il flusso quotidiano.",
        tags: ["Riproduzione continua", "Coda automatica"],
      },
      {
        title: "Offline e automazione",
        description:
          "Salva gli episodi offline e sincronizza i progressi, con storage compatibile S3, trascrizione e ricerca full-text. La manutenzione periodica gestisce aggiornamento dei feed, download automatici e pulizia dello spazio.",
        tags: ["Service Worker", "S3", "Full-text"],
      },
      {
        title: "Statistiche e riepilogo annuale",
        description:
          "Visualizza il tempo di ascolto cumulato, mappe di calore delle attività, la serie più lunga, il tempo risparmiato con velocità e salti, schemi per giorno e fascia oraria e una schermata annuale «Riepilogo dell'anno».",
        tags: ["Mappa di calore", "Riepilogo annuale"],
      },
      {
        title: "Multi-dispositivo e 11 lingue",
        description:
          "SSO OIDC (PKCE S256), MFA TOTP, chiavi API, sync gPodder API v2, server MCP integrato e specifica OpenAPI per client esterni, IA e mobile. Scegli tra 11 lingue dell'interfaccia e temi chiaro/scuro.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Scorciatoie da tastiera",
    shortcutsDescription: "Anche su desktop puoi controllare tutto dalla tastiera.",
    shortcuts: [
      "Riproduci / pausa",
      "Indietro 15 s / avanti 30 s",
      "Attiva o disattiva silenzio",
      "Regola velocità di riproduzione",
    ],
    languagesTitle: "Disponibile in 11 lingue",
    languagesDescription:
      "Puoi cambiare la lingua dell'interfaccia in qualsiasi momento dalle impostazioni.",
  },
  architecture: {
    eyebrow: "Architettura",
    heading: "Una struttura semplice, pensata per durare.",
    description: "Il repository separa in modo chiaro backend, frontend web e configurazione Docker.",
    details: [
      "Un backend Rust leggero e veloce che offre autenticazione (OIDC/MFA), RSS, trascrizione/ricerca full-text, storage S3, sync gPodder, server MCP e specifica OpenAPI.",
      "Una SPA veloce compilata con adapter-static. Supporta salvataggio offline, temi che reagiscono all'artwork e scorrimento dei titoli lunghi.",
      "Immagini Docker multi-arch linux/amd64 e linux/arm64 pubblicate su GHCR per un self-hosting leggero su Mac Apple Silicon e Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Avvio rapido",
    heading: "Avvialo subito con Docker.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " è già incluso, così puoi avviare tutto, inclusa la persistenza di database e media, con un solo comando.",
    setupNote:
      "Al primo accesso si apre una schermata di configurazione per creare l'account amministratore; subito dopo puoi iniziare a iscriverti ai feed RSS.",
    openRepo: "Apri il repository",
    readReadme: "Leggi il README",
    composeLabel: "Docker Compose (consigliato)",
    localDevLabel: "Sviluppo locale (Backend / Web)",
    copy: "Copia",
    copied: "Copiato",
    copyFailed: "Errore",
  },
  sponsor: {
    eyebrow: "Sostieni",
    heading: "Sostieni lo sviluppo",
    description:
      "Mion è un progetto open source sviluppato con licenza GPLv3. Se ti piace, puoi sostenere lo sviluppo tramite le piattaforme qui sotto.",
    descriptions: [
      "Sostieni lo sviluppo tramite GitHub, una tantum o in modo continuativo.",
      "Offri un caffè allo sviluppatore: qualsiasi importo è apprezzato.",
      "Invia il tuo sostegno con un messaggio dal Giappone.",
      "Consulta il codice sorgente, segnala problemi o lascia una stella.",
    ],
  },
  footer: {
    license: "Licenza GPLv3",
  },
};

export default it;
