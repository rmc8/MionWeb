import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: "https://mion.rmc-8.com",
	vite: {
		plugins: [tailwindcss()],
	},
	i18n: {
		defaultLocale: "en",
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
