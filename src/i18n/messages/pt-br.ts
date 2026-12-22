import type { Dictionary } from "./ja";

const ptBr: Dictionary = {
  meta: {
    title: "Mion — Servidor de podcasts auto-hospedado",
    description:
      "Um servidor de podcasts auto-hospedado simples e completo, feito com Rust (Laravel for Rust), SvelteKit e Docker. Suporta 20 idiomas, reprodução offline, playlists inteligentes, Podcasting 2.0, importação de áudio local, estatísticas de escuta, transcrição e busca em texto completo, armazenamento compatível com S3, OIDC/MFA, sincronização gPodder e servidor MCP integrado.",
  },
  nav: {
    features: "Recursos",
    architecture: "Arquitetura",
    quickstart: "Início rápido",
    sponsor: "Apoiar",
    github: "GitHub",
    themeToggle: "Alternar tema",
    languageLabel: "Alterar idioma",
  },
  hero: {
    logoAlt: "Logotipo do Mion",
    badge: "Servidor de podcasts auto-hospedado · GPLv3",
    titleLine1: "No seu próprio servidor,",
    titleLine2: "ouça podcasts com liberdade.",
    description:
      "é um servidor de podcasts auto-hospedado feito com Rust, SvelteKit e Docker. Gerencie assinaturas, desfrute de uma reprodução confortável, salve episódios offline e acompanhe suas estatísticas de escuta, tudo em um só lugar.",
    startWithDocker: "Começar com Docker",
    viewOnGithub: "Ver no GitHub",
    preview: {
      home: "Início",
      connected: "Conectado",
      latestEpisodes: "Episódios recentes",
      playToday: "Tocar os episódios de hoje em sequência",
      episode1Title: "Notas de design de um servidor auto-hospedado em Rust",
      episode1Meta: "Tech Log FM · faltam 24 min · com capítulos",
      saved: "Salvo",
      episode2Title: "Como funcionam a reprodução offline e a sincronização do progresso",
      episode2Meta: "Audio Craft · 38 min · não reproduzido",
      playNext: "Tocar em seguida",
      episode3Title: "Relembrando um ano de histórico de escuta",
      episode3Meta: "Daily Notes · 19 min · reproduzido",
      done: "Concluído",
      summaryTitle: "Resumo de escuta (exemplo)",
      totalTime: "Tempo total de escuta · 21,6 h economizadas com velocidade",
      heatmapCaption: "Mapa de calor de atividades (ilustrativo)",
      voiceBoost: "Reforço de voz",
      stopAfterEpisode: "Parar após este episódio",
    },
  },
  features: {
    eyebrow: "Recursos",
    heading: "Tudo o que você precisa para ouvir todos os dias, sem excessos.",
    description:
      "Da descoberta de programas à reprodução offline e ao resumo anual, tudo integrado em um único servidor auto-hospedado.",
    items: [
      {
        title: "Descobrir e assinar",
        description:
          "Assine diretamente por URL RSS ou descubra programas em diretórios e rankings por país e idioma. Organize com categorias, tags, favoritos e buscas salvas, importe/exporte OPML e siga apresentadores do Podcasting 2.0 entre programas.",
        tags: ["RSS", "Rankings", "OPML", "Seguir apresentadores"],
      },
      {
        title: "Reprodução confortável",
        description:
          "Velocidade variável, pular introdução/encerramento e anúncios, voltar automaticamente ao retomar, capítulos, soundbites navegáveis, timer de sono (incluindo parar após este episódio), reforço de voz, rolagem suave para títulos longos e atalhos de teclado.",
        tags: ["Velocidade", "Pular", "Capítulos"],
      },
      {
        title: "Fila e playlists",
        description:
          "Acumule episódios para reprodução contínua e adicione lotes a playlists. Reordene a fila ou as playlists arrastando e soltando, e use playlists inteligentes baseadas em condições para enfileirar episódios correspondentes. Ative a fila automática por programa para que novos episódios vão direto para a sua fila.",
        tags: ["Reprodução contínua", "Playlists inteligentes", "Arrastar e soltar"],
      },
      {
        title: "Offline e automação",
        description:
          "Salve episódios offline no seu dispositivo e sincronize o progresso da reprodução. Envie arquivos ou pastas de áudio local, edite metadados e capítulos de podcasts e episódios, use armazenamento compatível com S3, transcrição e busca em texto completo, e conte com manutenção programada e backups diários do SQLite.",
        tags: ["Service Worker", "Áudio local", "S3", "Busca completa"],
      },
      {
        title: "Estatísticas e retrospectiva anual",
        description:
          "Visualize o tempo acumulado de escuta, mapas de calor de atividades, a maior sequência, o tempo economizado com velocidade e pulos, padrões por dia e horário, e uma tela anual de «Retrospectiva do ano».",
        tags: ["Mapa de calor", "Resumo anual"],
      },
      {
        title: "Multi-dispositivo e 20 idiomas",
        description:
          "Conecte clientes externos, de IA e móveis com OIDC (PKCE S256) SSO, MFA TOTP, chaves de API de uso único, sincronização gPodder API v2, um servidor MCP integrado e uma especificação OpenAPI. Alterne entre 20 idiomas de interface e temas claro/escuro.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "Atalhos de teclado",
    shortcutsDescription: "No desktop, tudo pode ser controlado só pelo teclado.",
    shortcuts: [
      "Reproduzir / pausar",
      "Retroceder 15 s / avançar 30 s",
      "Alternar mudo",
      "Ajustar velocidade de reprodução",
    ],
    languagesTitle: "Disponível em 20 idiomas",
    languagesDescription:
      "Altere o idioma da interface a qualquer momento nas configurações.",
  },
  architecture: {
    eyebrow: "Arquitetura",
    heading: "Estrutura simples, feita para durar.",
    description:
      "O repositório separa de forma clara o backend, o frontend web e a configuração do Docker.",
    details: [
      "Um backend Rust leve e rápido com autenticação (OIDC/MFA), RSS, transcrição/busca completa, armazenamento S3, sincronização gPodder, servidor MCP e especificação OpenAPI.",
      "Uma SPA rápida compilada com adapter-static. Suporta salvamento offline, temas que reagem à arte e rolagem suave de títulos longos.",
      "Imagens Docker multiarquitetura linux/amd64 e linux/arm64 publicadas no GHCR para auto-hospedagem leve em Macs Apple Silicon e Raspberry Pi 5.",
    ],
  },
  quickstart: {
    eyebrow: "Início rápido",
    heading: "No ar rapidinho com Docker.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " já está incluído, então você sobe tudo, incluindo persistência de banco e mídia, com um único comando.",
    setupNote:
      "No primeiro acesso, uma tela de configuração abre para criar a conta de administrador, e você já pode começar a assinar feeds RSS.",
    openRepo: "Abrir repositório",
    readReadme: "Ler README",
    composeLabel: "Docker Compose (recomendado)",
    localDevLabel: "Desenvolvimento local (Backend / Web)",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Falhou",
  },
  sponsor: {
    eyebrow: "Apoiar",
    heading: "Apoie o desenvolvimento",
    description:
      "Mion é um projeto de código aberto desenvolvido sob a licença GPLv3. Se você gostar, pode apoiar o desenvolvimento pelas plataformas abaixo.",
    descriptions: [
      "Apoie o desenvolvimento pelo GitHub, uma vez ou recorrentemente.",
      "Pague um café para o desenvolvedor; qualquer valor é bem-vindo.",
      "Envie apoio junto com uma mensagem de dentro do Japão.",
      "Veja o código-fonte, relate problemas ou apoie com uma estrela.",
    ],
  },
  footer: {
    license: "Licença GPLv3",
  },
};

export default ptBr;
