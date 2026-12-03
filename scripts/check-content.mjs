import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { readSiteText } from "../lib/site-text.ts";
import { locales } from "../lib/locales.ts";

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
for (const { lang } of locales) readSiteText(lang);
const papers = JSON.parse(read("lib/publications.json"));
const source = JSON.parse(read("lib/publication-source.json"));
const matches = JSON.parse(read("docs/scix-matches.json")).records;
assert.equal(papers.length, source.scixResultCount, "Publication count must match the dated SciX verification.");
assert.equal(new Set(papers.map(p => p.id)).size, papers.length, "Duplicate publication ID.");
assert.deepEqual(new Set(papers.map(p => p.scix)), new Set(matches.map(p => p.scix)), "SciX membership mismatch.");
for (const paper of papers) {
  assert(paper.title && paper.authors && (paper.doi || paper.arxiv), `Incomplete paper: ${paper.id}`);
  assert(paper.bib.includes(`{${paper.id},`) && paper.bib.includes("Zhu, Pengpei"), `Check BibTeX: ${paper.id}`);
}
const expectedBib = [...papers].sort((a,b) => a.scixOrder-b.scixOrder).map(p => p.bib).join("\n\n") + "\n";
assert.equal(read("public/publications.bib"), expectedBib, "Run npm run bibliography to synchronize the download.");

const atlas = JSON.parse(read("lib/coauthors.json"));
assert.deepEqual(new Set(Object.keys(atlas.papers)), new Set(papers.map(p => p.id)), "Co-author map must cover the bibliography.");
for (const [id, place] of [...Object.entries(atlas.cities), ...Object.entries(atlas.institutes)]) {
  for (const { lang } of locales.filter(locale => locale.lang !== "en")) {
    const label = place.translations?.[lang];
    assert(typeof label === "string" && /\p{Script=Han}/u.test(label), `Missing ${lang} map name for ${id} (${place.name}).`);
  }
}
for (const [id, city] of Object.entries(atlas.cities)) {
  assert(city.name && /^[A-Z]{2}$/.test(city.country), `Invalid city or country: ${id}`);
  assert(Number.isFinite(city.lat) && Math.abs(city.lat) <= 90 && Number.isFinite(city.lon) && Math.abs(city.lon) <= 180, `Invalid map coordinates: ${id}`);
}
for (const [id, institute] of Object.entries(atlas.institutes)) {
  assert(institute.name && Object.hasOwn(atlas.cities, institute.city), `Missing institute name or city: ${id}`);
}
// The same person may have initials in one byline and a full given name in another.
function bylineKey(name) {
  const [family, given] = name.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}, ]/gu, "").split(", ");
  assert(family && given, `Invalid bibliographic author name: ${name}`);
  return family + ", " + given[0];
}
const coauthors = new Set();
const mappedInstitutes = new Set();
for (const paper of papers) {
  const byline = atlas.papers[paper.id];
  const source = new URL(byline.source);
  const onArxiv = source.hostname === "arxiv.org" && source.pathname.replace(/v\d+$/, "") === "/abs/" + paper.arxiv;
  const inJournal = source.hostname === "doi.org" && source.pathname.slice(1).toLowerCase() === paper.doi?.toLowerCase();
  assert(source.protocol === "https:" && (onArxiv || inJournal), `Wrong byline source: ${paper.id}`);
  const listed = paper.bib.match(/^\s*author\s*=\s*\{(.+)\},?$/m)[1].split(" and ").filter(name => name !== "Zhu, Pengpei");
  assert.deepEqual(Object.keys(byline.authors).map(bylineKey).sort(), listed.map(bylineKey).sort(), `Co-author byline mismatch: ${paper.id}`);
  for (const [author, institutes] of Object.entries(byline.authors)) {
    coauthors.add(author);
    assert(institutes.length > 0 && institutes.length === new Set(institutes).size, `Check affiliations for ${author} on ${paper.id}`);
    for (const id of institutes) {
      assert(Object.hasOwn(atlas.institutes, id), `Unknown institute ${id} on ${paper.id}`);
      mappedInstitutes.add(id);
    }
  }
}
assert.equal(mappedInstitutes.size, Object.keys(atlas.institutes).length, "An institute is missing its paper bylines.");
for (const photo of JSON.parse(read("lib/photography.json"))) {
  assert(existsSync(new URL(`../public${photo.src}`, import.meta.url)), `Missing photograph: ${photo.src}`);
}
// Asset hashes preserve the reviewed scientific labs and original image bytes.
const hashes = JSON.parse(read("docs/assets-sha256.json"));
for (const [name, expected] of Object.entries(hashes)) {
  const bytes = readFileSync(new URL(`../public/${name}`, import.meta.url));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), expected, `Asset changed: ${name}. Review it and update docs/assets-sha256.json intentionally.`);
}
console.log(`Verified website text, ${papers.length} SciX-matched records, ${coauthors.size} co-authors at ${mappedInstitutes.size} institutes, bibliography, photographs and ${Object.keys(hashes).length} asset hashes.`);
