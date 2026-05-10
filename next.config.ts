import redirects from "./redirects";

import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
	output: "standalone",
	images: {
		minimumCacheTTL: 2678400,
		qualities: [25, 50, 75, 80, 100],
		remotePatterns: [
			{
				hostname: "res.cloudinary.com",
			},
		],
	},
	allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev"],
	trailingSlash: false,
	reactStrictMode: true,
	redirects: redirects,
	headers: async () => {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
				],
			},
			{
				source: "/sw.js",
				headers: [
					{
						key: "Content-Type",
						value: "application/javascript; charset=utf-8",
					},
					{
						key: "Cache-Control",
						value: "no-cache, no-store, must-revalidate",
					},
				],
			},
		];
	},
	webpack: (webpackConfig) => {
		webpackConfig.resolve.extensionAlias = {
			".cjs": [".cts", ".cjs"],
			".js": [".ts", ".tsx", ".js", ".jsx"],
			".mjs": [".mts", ".mjs"],
		};

		return webpackConfig;
	},
	turbopack: {
		resolveExtensions: [
			".mdx",
			".tsx",
			".ts",
			".jsx",
			".js",
			".mjs",
			".mts",
			".cts",
			".cjs",
			".json",
		],
	},
	experimental: {
		staticGenerationRetryCount: 1,
		staticGenerationMaxConcurrency: 1,
		staticGenerationMinPagesPerWorker: 5,
	},
};

const withNextIntl = createNextIntlPlugin({
	experimental: {
		createMessagesDeclaration: "messages/fr.json",
	},
});

const nextIntlConfig = withNextIntl(nextConfig);

export default withPayload(nextIntlConfig, { devBundleServerPackages: false });
