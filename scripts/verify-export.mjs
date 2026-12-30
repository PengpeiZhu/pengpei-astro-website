import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { articles, articlePath } from "../lib/philosophy.ts";
import { locales } from "../lib/locales.ts";

const root = resolve("out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const pages = locales.map(({ path, lang }) => {
  const file = resolve(root, "." + path, "index.html");
  const html = readFileSync(file, "utf8");
  assert(html.includes(`<html lang="${lang}"`), `Incorrect document language: ${file}`);
  return html;
});
const articlePages = locales.flatMap(({ path, lang }, i) => articles.map(({ slug }) => {
  const route = path + articlePath(slug);
  const html = readFileSync(resolve(root, "." + route, "index.html"), "utf8");
  assert(pages[i].includes(`href="${basePath}${route}"`), `Missing article link: ${route}`);
  assert(html.includes(`<html lang="${lang}"`), `Wrong article language: ${route}`);
  for (const other of locales) {
    assert(html.includes(`href="${basePath}${other.path}${articlePath(slug)}"`), `Missing ${other.lang} edition of ${route}`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert(html.includes(`id="${id}"`), `Broken article anchor: ${route}#${id}`);
  }
  assert(!html.includes("language-mermaid"), `Unrendered diagram in ${route}`);
  return html;
}));
const papers = JSON.parse(readFileSync("lib/publications.json", "utf8"));
const photos = JSON.parse(readFileSync("lib/photography.json", "utf8"));
assert(pages[0].includes(`All publications · ${papers.length}`), "Export has stale publication count.");
const urls = [...pages, ...articlePages].flatMap(html => [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]));
// Font URLs resolve relative to the stylesheet on both custom and project domains.
const stylesheet = `${basePath}/fonts/garamond.css`;
assert(urls.includes(stylesheet), "Missing article stylesheet.");
const css = readFileSync(resolve(root, "fonts/garamond.css"), "utf8");
for (const [, file] of css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) {
  const url = new URL(file, "https://example.org" + stylesheet);
  assert(url.origin === "https://example.org", "Article fonts must be self-hosted.");
  urls.push(url.pathname);
}
urls.push(`${basePath}/photography/hero-milky-way.jpeg`, `${basePath}/interactive/uvj-sed-lab.html`, `${basePath}/interactive/sandage-sfh.html`);
urls.push(`${basePath}/maps/world.svg`);
urls.push(...photos.map(photo => `${basePath}${photo.src}`));
let checked = 0;
for (let url of new Set(urls)) {
  if (/^(?:[a-z][a-z\d+.-]*:|#|\/\/)/i.test(url)) continue;
  url = decodeURIComponent(url.split(/[?#]/)[0]);
  if (!url) continue;
  if (basePath) assert(url.startsWith(`${basePath}/`), `Asset bypasses project path: ${url}`);
  const relative = url.slice(basePath.length).replace(/^\//, "");
  const target = resolve(root, relative);
  assert(target === root || target.startsWith(`${root}/`), "Invalid export path.");
  assert(existsSync(target), `Missing export asset: ${url}`);
  if (!extname(target) && statSync(target).isDirectory()) assert(existsSync(resolve(target, "index.html")));
  checked++;
}
const documentPdfs = [...new Set(urls)]
  .filter(url => (url.startsWith(`${basePath}/talks/`) || url.startsWith(`${basePath}/philosophy/`)) && url.endsWith(".pdf"))
  .map(url => url.slice(basePath.length + 1));
for (const file of ["Pengpei-Zhu-CV.pdf", "publications.bib", "interactive/uvj-sed-lab.html", "interactive/sandage-sfh.html", "research/rs-outflow-escape-velocity.pdf", ...documentPdfs]) {
  assert(readFileSync(resolve(root, file)).equals(readFileSync(resolve("public", file))), `Export changed ${file}`);
}
writeFileSync(resolve(root, ".nojekyll"), "");
writeFileSync(resolve(root, "preview-config.json"), JSON.stringify({ basePath }) + "\n");
console.log(`Static export verified: ${checked} local references, ${articlePages.length} article pages, ${papers.length} publications, base path ${basePath || "/"}.`);
