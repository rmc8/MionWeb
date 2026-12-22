import type { Dictionary } from "./ja";

const es: Dictionary = {
  meta: {
    title: "Mion — Servidor de pódcast autoalojado",
    description:
      "Un servidor de pódcast autoalojado, sencillo y completo, creado con Rust (Laravel for Rust), SvelteKit y Docker. Compatible con 20 idiomas, reproducción sin conexión, listas de reproducción inteligentes, Podcasting 2.0, importación de audio local, estadísticas de escucha, transcripción y búsqueda de texto completo, almacenamiento compatible con S3, OIDC/MFA, sincronización gPodder y servidor MCP integrado.",
  },
  nav: {
    features: "Funciones",
    architecture: "Arquitectura",
    quickstart: "Inicio rápido",
    sponsor: "Patrocinar",
    github: "GitHub",
    themeToggle: "Cambiar tema",
    languageLabel: "Cambiar idioma",
  },
  hero: {
    logoAlt: "Logotipo de Mion",
    badge: "Servidor de pódcast autoalojado · GPLv3",
    titleLine1: "En tu propio servidor,",
    titleLine2: "disfruta de tus pódcast con libertad.",
    description:
      "es un servidor de pódcast autoalojado creado con Rust, SvelteKit y Docker. Gestiona suscripciones, disfruta de una reproducción cómoda, guarda episodios sin conexión y consulta tus estadísticas de escucha, todo en un entorno sencillo.",
    startWithDocker: "Empezar con Docker",
    viewOnGithub: "Ver en GitHub",
    preview: {
      home: "Inicio",
      connected: "Conectado",
      latestEpisodes: "Últimos episodios",
      playToday: "Reproducir juntos los episodios de hoy",
      episode1Title: "Notas de diseño de un servidor autoalojado en Rust",
      episode1Meta: "Tech Log FM · quedan 24 min · con capítulos",
      saved: "Guardado",
      episode2Title:
        "Cómo funcionan la reproducción sin conexión y la sincronización del progreso",
      episode2Meta: "Audio Craft · 38 min · sin reproducir",
      playNext: "Reproducir después",
      episode3Title: "Repasando un año de historial de escucha",
      episode3Meta: "Daily Notes · 19 min · reproducido",
      done: "Completado",
      summaryTitle: "Resumen de escucha (ejemplo)",
      totalTime: "Tiempo total de escucha · 21,6 h ahorradas con más velocidad",
      heatmapCaption: "Mapa de calor de actividad (ilustrativo)",
      voiceBoost: "Mejora de voz",
      stopAfterEpisode: "Detener tras este episodio",
    },
  },
  features: {
    eyebrow: "Funciones",
    heading: "Todo lo necesario para escuchar cada día, sin excesos.",
    description:
      "Desde descubrir programas hasta la reproducción sin conexión y el repaso anual, todo integrado en un único servidor autoalojado.",
    items: [
      {
        title: "Descubrir y suscribirse",
        description:
          "Suscríbete directamente mediante URL RSS o descubre programas en directorios y rankings por país e idioma. Organiza con categorías, etiquetas, favoritos y búsquedas guardadas, importa/exporta OPML y sigue a los presentadores de Podcasting 2.0 en todos los programas.",
        tags: ["RSS", "Rankings", "OPML", "Seguimiento de presentadores"],
      },
      {
        title: "Reproducción cómoda",
        description:
          "Velocidad variable, saltar intro/final y anuncios, rebobinar automáticamente al reanudar, capítulos, soundbites navegables, temporizador para dormir (también detener tras este episodio), mejora de voz, desplazamiento suave para títulos largos y atajos de teclado.",
        tags: ["Velocidad", "Saltar", "Capítulos"],
      },
      {
        title: "Cola y listas de reproducción",
        description:
          "Acumula episodios para reproducirlos seguidamente y añade lotes a listas de reproducción. Reordena la cola o las listas de reproducción arrastrando y soltando, y usa listas de reproducción inteligentes basadas en condiciones para encolar los episodios que coincidan. Activa por programa la cola automática para que los nuevos episodios vayan directamente a tu cola.",
        tags: ["Reproducción continua", "Listas inteligentes", "Arrastrar y soltar"],
      },
      {
        title: "Sin conexión y automatización",
        description:
          "Guarda episodios sin conexión en tu dispositivo y sincroniza el progreso. Sube archivos o carpetas de audio local, edita los metadatos y capítulos de pódcast y episodios, usa almacenamiento compatible con S3, transcripción y búsqueda de texto completo, y apóyate en el mantenimiento programado y las copias de seguridad diarias de SQLite.",
        tags: ["Service Worker", "Audio local", "S3", "Búsqueda completa"],
      },
      {
        title: "Estadísticas y repaso del año",
        description:
          "Visualiza el tiempo acumulado de escucha, mapas de calor de actividad, la racha más larga, el tiempo ahorrado por velocidad y saltos, patrones por día y hora, y una pantalla anual de «Repaso del año».",
        tags: ["Mapa de calor", "Resumen anual"],
      },
      {
        title: "Multidispositivo y 20 idiomas",
        description:
          "Conecta clientes externos, de IA y móviles con OIDC (PKCE S256) SSO, MFA TOTP, claves API de un solo uso, sincronización gPodder API v2, servidor MCP integrado y especificación OpenAPI. Cambia entre 20 idiomas de interfaz y temas claro/oscuro.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Atajos de teclado",
    shortcutsDescription: "En escritorio también puedes controlarlo todo solo con el teclado.",
    shortcuts: [
      "Reproducir / pausar",
      "Retroceder 15 s / avanzar 30 s",
      "Activar o desactivar silencio",
      "Ajustar velocidad de reproducción",
    ],
    languagesTitle: "Disponible en 20 idiomas",
    languagesDescription:
      "Puedes cambiar el idioma de la interfaz en cualquier momento desde Ajustes.",
  },
  architecture: {
    eyebrow: "Arquitectura",
    heading: "Una estructura sencilla, fácil de mantener a largo plazo.",
    description:
      "El repositorio separa claramente el backend, el frontend web y la configuración de Docker.",
    details: [
      "Un backend ligero y rápido en Rust que ofrece autenticación (OIDC/MFA), RSS, transcripción/búsqueda completa, almacenamiento S3, sincronización gPodder, servidor MCP y especificación OpenAPI.",
      "Una SPA rápida compilada con adapter-static. Admite guardado sin conexión, temas que reaccionan a la portada y desplazamiento suave en títulos largos.",
      "Imágenes Docker multiarquitectura linux/amd64 y linux/arm64 publicadas en GHCR para autoalojarlo fácilmente en Mac con Apple Silicon y Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Inicio rápido",
    heading: "Ponlo en marcha con Docker.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " ya está incluido, así que puedes levantar todo, incluida la persistencia de base de datos y medios, con un solo comando.",
    setupNote:
      "En el primer acceso se abre una pantalla de configuración para crear la cuenta de administrador y empezar a suscribirte a feeds RSS de inmediato.",
    openRepo: "Abrir repositorio",
    readReadme: "Leer README",
    composeLabel: "Docker Compose (recomendado)",
    localDevLabel: "Desarrollo local (Backend / Web)",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Error",
  },
  sponsor: {
    eyebrow: "Patrocinar",
    heading: "Apoya el desarrollo",
    description:
      "Mion es un proyecto de código abierto desarrollado bajo licencia GPLv3. Si te gusta, puedes apoyar su desarrollo a través de las siguientes plataformas.",
    descriptions: [
      "Apoya el desarrollo a través de GitHub, de forma puntual o recurrente.",
      "Invita a un café al desarrollador; cualquier cantidad ayuda.",
      "Envía tu apoyo con un mensaje desde Japón.",
      "Consulta el código fuente, informa de incidencias o da una estrella.",
    ],
  },
  footer: {
    license: "Licencia GPLv3",
  },
};

export default es;
