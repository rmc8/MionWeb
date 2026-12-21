import type { Dictionary } from "./messages/ja";
import ja from "./messages/ja";
import en from "./messages/en";
import de from "./messages/de";
import es from "./messages/es";
import fr from "./messages/fr";
import it from "./messages/it";
import ko from "./messages/ko";
import ptBr from "./messages/pt-br";
import ru from "./messages/ru";
import zhHans from "./messages/zh-hans";
import zhHant from "./messages/zh-hant";

export type { Dictionary };

export const localeConfigs = [
  { code: "ja", htmlLang: "ja", label: "日本語" },
  { code: "en", htmlLang: "en", label: "English" },
  { code: "de", htmlLang: "de", label: "Deutsch" },
  { code: "es", htmlLang: "es", label: "Español" },
  { code: "fr", htmlLang: "fr", label: "Français" },
  { code: "it", htmlLang: "it", label: "Italiano" },
  { code: "ko", htmlLang: "ko", label: "한국어" },
  { code: "pt-br", htmlLang: "pt-BR", label: "Português (BR)" },
  { code: "ru", htmlLang: "ru", label: "Русский" },
  { code: "zh-hans", htmlLang: "zh-Hans", label: "简体中文" },
  { code: "zh-hant", htmlLang: "zh-Hant", label: "繁體中文" },
] as const;

export type Locale = (typeof localeConfigs)[number]["code"];

export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = {
  ja,
  en,
  de,
  es,
  fr,
  it,
  ko,
  "pt-br": ptBr,
  ru,
  "zh-hans": zhHans,
  "zh-hant": zhHant,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? ja;
}

export function getLocaleConfig(locale: Locale) {
  return localeConfigs.find((config) => config.code === locale) ?? localeConfigs[0];
}

function normalizeBase(base: string): string {
  if (!base) return "/";
  return base.endsWith("/") ? base : `${base}/`;
}

export function getBasePath(): string {
  return normalizeBase(import.meta.env.BASE_URL);
}

export function getAssetPath(path: string): string {
  return `${getBasePath()}${path.replace(/^\//, "")}`;
}

export function getLocalePath(locale: Locale, hash = ""): string {
  const base = getBasePath();
  return locale === defaultLocale ? `${base}${hash}` : `${base}${locale}/${hash}`;
}
