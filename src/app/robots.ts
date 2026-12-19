import type { MetadataRoute } from "next";

/**
 * The website pages are for search engines; the JSON API and the vector tiles
 * are not. Without this file crawlers fetch /api/v1/... and report each answer
 * as a page they could not index.
 *
 * /regions/ and /postal-codes are not pages either: they are the short API
 * paths the home page and the docs show as examples (the real path starts
 * with /api/v1). Crawlers read them as links and get a 404.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/tiles/", "/regions/", "/postal-codes"],
    },
  };
}
