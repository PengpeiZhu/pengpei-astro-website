import type { MetadataRoute } from "next";
import { articles, articlePath } from "../lib/philosophy";
import { locales } from "../lib/locales";
import { siteUrl } from "../lib/site-path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = locales.flatMap(({ path }) => [path, ...articles.map(({ slug }) => path + articlePath(slug))]);
  return [...pages, "/interactive/uvj-sed-lab.html", "/interactive/sandage-sfh.html"].map(path => ({
    url: siteUrl(path),
  }));
}
