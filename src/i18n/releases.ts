import { defaultLocale, type Locale } from "@/i18n";

export interface ReleasesCopy {
  metaTitle: string;
  metaDescription: string;
  navLabel: string;
  eyebrow: string;
  heading: string;
  description: string;
  backHome: string;
  viewOnGithub: string;
  latestBadge: string;
}

const copyByLocale: Record<Locale, ReleasesCopy> = {
  ja: {
    metaTitle: "リリースノート — Mion",
    metaDescription: "セルフホスト型ポッドキャストサーバーMionのリリースノートと変更履歴。",
    navLabel: "リリース",
    eyebrow: "変更履歴",
    heading: "リリースノート",
    description: "Mionの各バージョンにおける主な追加機能・修正・改善点をまとめています。",
    backHome: "ホームに戻る",
    viewOnGithub: "GitHubで見る",
    latestBadge: "最新",
  },
  en: {
    metaTitle: "Release Notes — Mion",
    metaDescription: "Release notes and changelog for Mion, a self-hosted podcast server.",
    navLabel: "Releases",
    eyebrow: "Changelog",
    heading: "Release notes",
    description: "Summary of notable features, fixes, and improvements across Mion releases.",
    backHome: "Back to home",
    viewOnGithub: "View on GitHub",
    latestBadge: "Latest",
  },
  de: {
    metaTitle: "Versionshinweise — Mion",
    metaDescription: "Versionshinweise und Änderungsprotokoll für Mion.",
    navLabel: "Releases",
    eyebrow: "Changelog",
    heading: "Versionshinweise",
    description: "Übersicht über neue Funktionen, Fehlerbehebungen und Verbesserungen in Mion.",
    backHome: "Zur Startseite",
    viewOnGithub: "Auf GitHub ansehen",
    latestBadge: "Aktuell",
  },
  es: {
    metaTitle: "Notas de lanzamiento — Mion",
    metaDescription: "Notas de lanzamiento y registro de cambios de Mion.",
    navLabel: "Versiones",
    eyebrow: "Cambios",
    heading: "Notas de lanzamiento",
    description: "Resumen de nuevas funciones, correcciones y mejoras en cada versión de Mion.",
    backHome: "Volver al inicio",
    viewOnGithub: "Ver en GitHub",
    latestBadge: "Última",
  },
  fr: {
    metaTitle: "Notes de version — Mion",
    metaDescription: "Notes de version et journal des modifications de Mion.",
    navLabel: "Versions",
    eyebrow: "Historique",
    heading: "Notes de version",
    description: "Résumé des nouveautés, correctifs et améliorations de chaque version de Mion.",
    backHome: "Retour à l’accueil",
    viewOnGithub: "Voir sur GitHub",
    latestBadge: "Dernière",
  },
  it: {
    metaTitle: "Note di rilascio — Mion",
    metaDescription: "Note di rilascio e changelog di Mion.",
    navLabel: "Versioni",
    eyebrow: "Changelog",
    heading: "Note di rilascio",
    description: "Riepilogo delle principali novità, correzioni e miglioramenti di Mion.",
    backHome: "Torna alla home",
    viewOnGithub: "Vedi su GitHub",
    latestBadge: "Ultima",
  },
  ko: {
    metaTitle: "릴리스 노트 — Mion",
    metaDescription: "셀프 호스트 팟캐스트 서버 Mion의 릴리스 노트와 변경 기록입니다.",
    navLabel: "릴리스",
    eyebrow: "변경 기록",
    heading: "릴리스 노트",
    description: "Mion 각 버전의 주요 추가 기능, 수정 사항 및 개선 내용을 정리했습니다.",
    backHome: "홈으로 돌아가기",
    viewOnGithub: "GitHub에서 보기",
    latestBadge: "최신",
  },
  "pt-br": {
    metaTitle: "Notas da versão — Mion",
    metaDescription: "Notas da versão e changelog do Mion.",
    navLabel: "Versões",
    eyebrow: "Changelog",
    heading: "Notas da versão",
    description: "Resumo dos principais recursos, correções e melhorias de cada versão do Mion.",
    backHome: "Voltar ao início",
    viewOnGithub: "Ver no GitHub",
    latestBadge: "Mais recente",
  },
  ru: {
    metaTitle: "Примечания к выпуску — Mion",
    metaDescription: "Примечания к выпуску и список изменений Mion.",
    navLabel: "Релизы",
    eyebrow: "Изменения",
    heading: "Примечания к выпуску",
    description: "Сводка новых функций, исправлений и улучшений в версиях Mion.",
    backHome: "На главную",
    viewOnGithub: "Открыть на GitHub",
    latestBadge: "Последняя",
  },
  "zh-hans": {
    metaTitle: "发行说明 — Mion",
    metaDescription: "自托管播客服务器 Mion 的发行说明与更新日志。",
    navLabel: "版本",
    eyebrow: "更新日志",
    heading: "发行说明",
    description: "汇总 Mion 各版本的主要新增功能、修复与改进。",
    backHome: "返回首页",
    viewOnGithub: "在 GitHub 上查看",
    latestBadge: "最新",
  },
  "zh-hant": {
    metaTitle: "發行說明 — Mion",
    metaDescription: "自架播客伺服器 Mion 的發行說明與更新日誌。",
    navLabel: "版本",
    eyebrow: "更新日誌",
    heading: "發行說明",
    description: "彙整 Mion 各版本的主要新增功能、修正與改進。",
    backHome: "返回首頁",
    viewOnGithub: "在 GitHub 上檢視",
    latestBadge: "最新",
  },
};

export function getReleasesCopy(locale: Locale = defaultLocale): ReleasesCopy {
  return copyByLocale[locale] ?? copyByLocale[defaultLocale];
}
