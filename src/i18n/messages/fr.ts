import type { Dictionary } from "./ja";

const fr: Dictionary = {
  meta: {
    title: "Mion — Serveur de podcasts auto-hébergé",
    description:
      "Un serveur de podcasts auto-hébergé construit avec Rust (Laravel for Rust), SvelteKit et Docker. Prise en charge de 20 langues, lecture hors ligne, playlists intelligentes, Podcasting 2.0, import audio local, statistiques d'écoute, transcription et recherche plein texte, stockage compatible S3, OIDC/MFA, synchro gPodder et serveur MCP intégré.",
  },
  nav: {
    features: "Fonctionnalités",
    architecture: "Architecture",
    quickstart: "Démarrage rapide",
    sponsor: "Soutenir",
    github: "GitHub",
    themeToggle: "Changer de thème",
    languageLabel: "Changer de langue",
  },
  hero: {
    logoAlt: "Logo Mion",
    badge: "Serveur de podcasts auto-hébergé · GPLv3",
    titleLine1: "Sur votre propre serveur,",
    titleLine2: "écoutez vos podcasts en toute liberté.",
    description:
      "est un serveur de podcasts auto-hébergé construit avec Rust, SvelteKit et Docker. Gérez vos abonnements, profitez d'une lecture agréable, enregistrez des épisodes hors ligne et suivez vos statistiques d'écoute, le tout dans un environnement simple.",
    startWithDocker: "Démarrer avec Docker",
    viewOnGithub: "Voir sur GitHub",
    preview: {
      home: "Accueil",
      connected: "Connecté",
      latestEpisodes: "Derniers épisodes",
      playToday: "Lire les épisodes du jour à la suite",
      episode1Title: "Notes de conception d'un serveur auto-hébergé en Rust",
      episode1Meta: "Tech Log FM · 24 min restantes · avec chapitres",
      saved: "Enregistré",
      episode2Title:
        "Comment fonctionnent la lecture hors ligne et la synchronisation de progression",
      episode2Meta: "Audio Craft · 38 min · non écouté",
      playNext: "Lire ensuite",
      episode3Title: "Retour sur une année d'écoute",
      episode3Meta: "Daily Notes · 19 min · écouté",
      done: "Terminé",
      summaryTitle: "Résumé d'écoute (exemple)",
      totalTime: "Temps d'écoute total · 21,6 h gagnées grâce à l'accélération",
      heatmapCaption: "Carte de chaleur d'activité (illustrative)",
      voiceBoost: "Boost de voix",
      stopAfterEpisode: "Arrêter après cet épisode",
    },
  },
  features: {
    eyebrow: "Fonctionnalités",
    heading: "Tout ce qu'il faut pour écouter au quotidien, sans superflu.",
    description:
      "De la découverte des émissions à la lecture hors ligne en passant par le bilan annuel, tout est réuni dans un seul serveur auto-hébergé.",
    items: [
      {
        title: "Découvrir et s'abonner",
        description:
          "Abonnez-vous directement par URL RSS ou découvrez des émissions via des annuaires et classements par pays et par langue. Organisez avec catégories, tags, favoris et recherches enregistrées, importez/exportez en OPML et suivez les animateurs Podcasting 2.0 entre les émissions.",
        tags: ["RSS", "Classements", "OPML", "Suivi des animateurs"],
      },
      {
        title: "Écoute confortable",
        description:
          "Lecture à vitesse variable, saut des intros/outros et des publicités, retour automatique à la reprise, chapitres, soundbites navigables, minuteur de sommeil (y compris arrêt après cet épisode), boost de voix, défilement fluide des titres longs et raccourcis clavier.",
        tags: ["Vitesse", "Saut", "Chapitres"],
      },
      {
        title: "File et playlists",
        description:
          "Empilez les épisodes à écouter pour une lecture en continu et ajoutez des lots à des playlists. Réordonnez la file ou les playlists par glisser-déposer et utilisez des playlists intelligentes basées sur des conditions pour mettre en file les épisodes correspondants. Activez par émission « ajouter automatiquement les nouveaux épisodes à la file » pour automatiser votre routine.",
        tags: ["Lecture continue", "Playlists intelligentes", "Glisser-déposer"],
      },
      {
        title: "Hors ligne et automatisation",
        description:
          "Enregistrez des épisodes hors ligne sur votre appareil et synchronisez la progression. Envoyez des fichiers audio locaux ou importez des dossiers, modifiez les métadonnées des podcasts et des épisodes ainsi que les chapitres, et profitez du stockage compatible S3, de la transcription et de la recherche plein texte, de la maintenance planifiée et des sauvegardes SQLite quotidiennes.",
        tags: ["Service Worker", "Audio local", "S3", "Recherche plein texte"],
      },
      {
        title: "Statistiques et bilan annuel",
        description:
          "Visualisez le temps d'écoute cumulé, les cartes de chaleur d'activité, la plus longue série, le temps gagné grâce à l'accélération et aux sauts, les tendances par jour et heure, ainsi qu'un écran annuel « Bilan de l'année ».",
        tags: ["Carte de chaleur", "Bilan annuel"],
      },
      {
        title: "Multi-appareils et 20 langues",
        description:
          "SSO OIDC (PKCE S256), MFA TOTP, gestion des clés API, synchro gPodder API v2, serveur MCP intégré et spécification OpenAPI pour les clients externes, IA et mobiles. Passez entre 20 langues d'interface et thèmes clair/sombre.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Raccourcis clavier",
    shortcutsDescription: "Sur ordinateur, tout se contrôle au clavier.",
    shortcuts: [
      "Lecture / pause",
      "Reculer de 15 s / avancer de 30 s",
      "Activer ou couper le son",
      "Ajuster la vitesse de lecture",
    ],
    languagesTitle: "Disponible en 20 langues",
    languagesDescription: "La langue d'affichage se change à tout moment dans les paramètres.",
  },
  architecture: {
    eyebrow: "Architecture",
    heading: "Une structure simple, conçue pour durer.",
    description:
      "Le dépôt sépare clairement le backend, le frontend web et la configuration Docker.",
    details: [
      "Un backend Rust léger et rapide fournissant authentification (OIDC/MFA), RSS, transcription/recherche plein texte, stockage S3, synchro gPodder, serveur MCP et spécification OpenAPI.",
      "Une SPA rapide compilée avec adapter-static. Prend en charge l'enregistrement hors ligne, des thèmes réactifs à la pochette et le défilement des titres longs.",
      "Images Docker multi-arch linux/amd64 et linux/arm64 publiées sur GHCR pour un auto-hébergement léger sur Mac Apple Silicon et Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Démarrage rapide",
    heading: "Lancez-le en un instant avec Docker.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " est fourni : vous démarrez tout, y compris la persistance de la base et des médias, avec une seule commande.",
    setupNote:
      "À la première visite, un écran d'installation s'ouvre pour créer un compte administrateur, puis vous pouvez commencer à vous abonner à des flux RSS.",
    openRepo: "Ouvrir le dépôt",
    readReadme: "Lire le README",
    composeLabel: "Docker Compose (recommandé)",
    localDevLabel: "Développement local (Backend / Web)",
    copy: "Copier",
    copied: "Copié",
    copyFailed: "Échec",
  },
  sponsor: {
    eyebrow: "Soutenir",
    heading: "Soutenir le développement",
    description:
      "Mion est un projet open source développé sous licence GPLv3. Si vous l'appréciez, vous pouvez soutenir son développement via les plateformes ci-dessous.",
    descriptions: [
      "Soutenez le développement via GitHub, ponctuellement ou régulièrement.",
      "Offrez un café au développeur, quel que soit le montant.",
      "Envoyez un soutien avec un message depuis le Japon.",
      "Consultez le code source, signalez des problèmes ou soutenez avec une étoile.",
    ],
  },
  footer: {
    license: "Licence GPLv3",
  },
};

export default fr;
