import type { Config } from "@/payload-types";

import configPromise from "@payload-config";
import { getPayload } from "payload";
import { unstable_cache } from "next/cache";

type Global = keyof Config["globals"];

async function getGlobal(slug: Global, depth = 0, locale: string = "en") {
	const payload = await getPayload({ config: configPromise });

	return await payload.findGlobal({
		slug,
		depth,
		locale: locale as any,
	});
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug
 */
export const getCachedGlobal = (
	slug: Global,
	depth = 0,
	locale: string = "en",
) =>
	unstable_cache(async () => getGlobal(slug, depth, locale), [slug, locale], {
		tags: [`global_${slug}`],
	});
