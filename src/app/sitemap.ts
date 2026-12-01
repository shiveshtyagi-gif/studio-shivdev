import type { MetadataRoute } from "next";
import { getArtists } from "@/lib/data";
import { NAV_LINKS } from "@/lib/nav";
import { SITE_URL } from "@/lib/site";

/** Every public page, for search engines: /sitemap.xml */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artists = await getArtists();
  const paths = [
    "/",
    ...NAV_LINKS.map((l) => l.href),
    ...artists.map((a) => `/artists/${a.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
