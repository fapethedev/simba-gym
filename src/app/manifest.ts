import { MetadataRoute } from "next";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
	const t = await getTranslations({
		locale: routing.defaultLocale,
		namespace: "Manifest",
	});

	return {
		id: "nciernvhe-adzxjn-1B43ONKJe",
		name: "Simba Gym",
		short_name: "SG",
		description: t("description"),
		start_url: "/",
		display: "standalone",
		display_override: ["window-controls-overlay"],
		background_color: "#F2F4E3FF",
		theme_color: "#368065FF",
		orientation: "portrait-primary",
		lang: "fr",
		dir: "ltr",
		prefer_related_applications: false,
		icons: [
			{
				src: "/favicon.ico",
				sizes: "16x16",
				type: "image/x-icon",
			},
			{
				src: "/icon.png",
				sizes: "32x32",
				type: "image/x-icon",
			},
			{
				src: "/apple-icon.png",
				sizes: "180x180",
				type: "image/png",
			},
			{
				src: "/icon-192x192.png",
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: "/icon-maskable-192x192.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "maskable",
			},
			{
				src: "/icon-512x512.png",
				sizes: "512x512",
				type: "image/png",
			},
			{
				src: "/icon-maskable-512x512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
		categories: ["sport", "business", "coaching", "health"],
		shortcuts: [
			{
				name: t("shortcuts.post.name"),
				short_name: t("shortcuts.post.shortName"),
				description: t("shortcuts.post.description"),
				url: "/posts",
				icons: [
					{
						src: "/shortcuts-icon-192x192.png",
						sizes: "192x192",
						type: "image/png",
					},
					{
						src: "/shortcuts-icon-192x192.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
				],
			},
		],
		screenshots: [
			{
				src: "/screenshot-narrow-1.png",
				type: "image/png",
				form_factor: "narrow",
			},
			{
				src: "/screenshot-wide-1.png",
				type: "image/jpg",
				form_factor: "wide",
			},
		],
	};
}
