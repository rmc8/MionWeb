import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: "https://rmc8.github.io",
	base: "/MionWeb",
	vite: {
		plugins: [tailwindcss()],
	},
	i18n: {
		defaultLocale: "ja",
		locales: [
			"ja",
			"en",
			"de",
			"es",
			"fr",
			"it",
			"ko",
			"pt-br",
			"ru",
			"zh-hans",
			"zh-hant",
		],
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
