import { napiImageService } from "@astrojs/image-napi";
import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: "https://mion.rmc-8.com",
	image: {
		service: napiImageService(),
	},
	vite: {
		plugins: [tailwindcss()],
		// @napi-rs/image is a native module. Keep it external so the prerender build
		// does not try to bundle its .node binary (necessary with pnpm).
		environments: {
			ssr: {
				resolve: {
					external: ["@napi-rs/image"],
				},
			},
			prerender: {
				resolve: {
					external: ["@napi-rs/image"],
				},
			},
		},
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
