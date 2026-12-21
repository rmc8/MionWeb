import type { Dictionary } from "./ja";

const es: Dictionary = {
  meta: {
    title: "Mion — Servidor de pódcast autoalojado",
    description:
      "Un servidor de pódcast autoalojado, sencillo y completo, creado con Rust (Laravel for Rust), SvelteKit y Docker. Compatible con 11 idiomas, reproducción sin conexión, estadísticas de escucha, OPML y gestión de claves API.",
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
          "Suscríbete directamente mediante URL RSS o descubre programas en directorios y rankings por país e idioma. Organiza con categorías, etiquetas y favoritos, e importa/exporta OPML.",
        tags: ["RSS", "Rankings", "OPML"],
      },
      {
        title: "Reproducción cómoda",
        description:
          "Velocidad variable, saltar introducción/final, rebobinar automáticamente al reanudar, capítulos, temporizador para dormir (también detener tras este episodio), mejora de voz y atajos de teclado.",
        tags: ["Velocidad", "Saltar", "Capítulos"],
      },
      {
        title: "Cola y listas de reproducción",
        description:
          "Acumula episodios para reproducirlos seguidamente. Añade lotes a listas de reproducción y activa por programa «añadir automáticamente nuevos episodios a la cola» para automatizar tu rutina diaria.",
        tags: ["Reproducción continua", "Cola automática"],
      },
      {
        title: "Sin conexión y automatización",
        description:
          "Guarda episodios sin conexión en tu dispositivo y sincroniza el progreso. El mantenimiento periódico del servidor se encarga de actualizar feeds, descargar automáticamente episodios nuevos y limpiar almacenamiento.",
        tags: ["Service Worker", "Descarga automática"],
      },
      {
        title: "Estadísticas y repaso del año",
        description:
          "Visualiza el tiempo acumulado de escucha, mapas de calor de actividad, la racha más larga, el tiempo ahorrado por velocidad y saltos, patrones por día y hora, y una pantalla anual de «Repaso del año».",
        tags: ["Mapa de calor", "Resumen anual"],
      },
      {
        title: "Multidispositivo y 11 idiomas",
        description:
          "Gestión de claves API que solo muestra la clave en texto plano al crearla, además de especificación OpenAPI para clientes externos y móviles. Cambia entre 11 idiomas de interfaz (japonés, inglés y más) y temas claro/oscuro.",
        tags: ["Claves API", "11 idiomas", "OpenAPI"],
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
    languagesTitle: "Disponible en 11 idiomas",
    languagesDescription:
      "Puedes cambiar el idioma de la interfaz en cualquier momento desde Ajustes.",
  },
  architecture: {
    eyebrow: "Arquitectura",
    heading: "Una estructura sencilla, fácil de mantener a largo plazo.",
    description:
      "El repositorio separa claramente el backend, el frontend web y la configuración de Docker.",
    details: [
      "Un backend ligero y rápido en Rust que ofrece autenticación, obtención de RSS, descargas, estadísticas y especificación OpenAPI.",
      "Una SPA rápida compilada con adapter-static. Admite guardado sin conexión y temas que reaccionan a la portada.",
      "Compilación multietapa y volúmenes persistentes (mion-db / mion-media) para autoalojarlo sin complicaciones.",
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
