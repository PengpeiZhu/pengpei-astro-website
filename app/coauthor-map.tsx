"use client";

import { useMemo, useRef, useState } from "react";
import records from "../lib/coauthors.json";
import publications from "../lib/publications.json";
import { translator } from "../lib/site-labels";
import type { Locale } from "../lib/locales";
import InstituteAtlas, { worldView, type MapCity, type MapView } from "./institute-atlas";
import "./coauthor-map.css";

type NamedPlace = { name: string; translations: Record<Exclude<Locale, "en">, string> };
type City = NamedPlace & { country: string; lat: number; lon: number };
type Byline = { source: string; authors: Record<string, string[]> };
const cities: Record<string, City> = records.cities;
const bylines: Record<string, Byline> = records.papers;
const years = Array.from(new Set(publications.map(p => p.year))).sort().reverse();

type Paper = { id: string; title: string; year: string; identifier: string; source: string; authors: string[] };
type Institute = NamedPlace & { id: string; city: string; papers: Paper[] };

function placeLabel(place: NamedPlace, locale: Locale) {
  return locale === "en" ? place.name : place.translations[locale];
}

const nonLettersOrNumbers = new RegExp("[^\\p{L}\\p{N}]+", "gu");

function searchText(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "").replace(nonLettersOrNumbers, " ").trim();
}

function authorName(bibName: string) {
  const [family, given] = bibName.split(", ");
  return given + " " + family;
}

// Each author is attached to the institutes on this particular paper's byline.
const directory = new Map<string, Institute>(
  Object.entries(records.institutes).map(([id, institute]) => [id, { id, ...institute, papers: [] }]),
);
for (const paper of [...publications].sort((a, b) => a.scixOrder - b.scixOrder)) {
  const byline = bylines[paper.id];
  const authorsAt = new Map<string, string[]>();
  for (const [author, institutes] of Object.entries(byline.authors)) {
    for (const id of institutes) {
      const names = authorsAt.get(id) ?? [];
      names.push(authorName(author));
      authorsAt.set(id, names);
    }
  }
  for (const [id, authors] of authorsAt) {
    directory.get(id)!.papers.push({
      id: paper.id, title: paper.title, year: paper.year, source: byline.source,
      identifier: [paper.doi, paper.arxiv && "arXiv:" + paper.arxiv].join(" "), authors,
    });
  }
}

export default function CoauthorMap({ locale, year, onYear }: { locale: Locale; year: string; onYear: (year: string) => void }) {
  const t = useMemo(() => translator(locale), [locale]);
  const regions = useMemo(() => new Intl.DisplayNames([locale], { type: "region" }), [locale]);
  const [query, setQuery] = useState("");
  const [cityIds, setCityIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [view, setView] = useState<MapView>(worldView);
  const panelTitle = useRef<HTMLHeadingElement>(null);

  const matches = useMemo(() => {
    const terms = searchText(query).split(" ").filter(Boolean);
    const institutes: Institute[] = [];
    const authors = new Set<string>(), papers = new Set<string>();
    const places = new Map<string, MapCity>();
    for (const institute of directory.values()) {
      const city = cities[institute.city];
      const locationText = [
        institute.name, ...Object.values(institute.translations),
        city.name, ...Object.values(city.translations), city.country, regions.of(city.country),
      ].join(" ");
      const sharedPapers = institute.papers.filter(p => {
        if (year !== "all" && p.year !== year) return false;
        if (!terms.length) return true;
        const text = searchText([locationText, p.title, t(p.title), p.identifier, p.year, ...p.authors].join(" "));
        return terms.every(term => text.includes(term));
      });
      if (!sharedPapers.length) continue;
      institutes.push({ ...institute, papers: sharedPapers });
      const place = places.get(institute.city) ?? { id: institute.city, name: placeLabel(city, locale), lat: city.lat, lon: city.lon, count: 0 };
      place.count++;
      places.set(institute.city, place);
      for (const p of sharedPapers) {
        papers.add(p.id);
        for (const author of p.authors) authors.add(author);
      }
    }
    institutes.sort((a, b) => b.papers.length - a.papers.length || placeLabel(a, locale).localeCompare(placeLabel(b, locale), locale));
    return { institutes, cities: Array.from(places.values()), paperCount: papers.size, authorCount: authors.size };
  }, [year, query, regions, locale, t]);

  const selected = matches.institutes.find(i => i.id === selectedId);
  const listed = cityIds.length ? matches.institutes.filter(i => cityIds.includes(i.city)) : matches.institutes;
  const cityLabel = (id: string) => placeLabel(cities[id], locale);
  const areaTitle = cityIds.length === 1 ? cityLabel(cityIds[0]) : t("Institutes");
  const placeName = (id: string) => {
    const region = regions.of(cities[id].country);
    return locale === "en" ? cityLabel(id) + ", " + region : region + " · " + cityLabel(id);
  };
  const count = (n: number, singular: string, plural: string) => n + " " + t(n === 1 ? singular : plural);

  function resetArea() {
    setCityIds([]);
    setSelectedId("");
    setView(worldView);
  }
  function focusDetails() {
    requestAnimationFrame(() => { panelTitle.current?.focus({ preventScroll: true }); });
  }
  function selectInstitute(institute: Institute) {
    setSelectedId(institute.id);
    const city = cities[institute.city];
    setView({ lat: city.lat, lon: city.lon, zoom: Math.max(view.zoom, 5) });
    focusDetails();
  }
  function selectCities(ids: string[]) {
    setCityIds(ids);
    const nearby = matches.institutes.filter(i => ids.includes(i.city));
    setSelectedId(nearby.length === 1 ? nearby[0].id : "");
    focusDetails();
  }

  return <section className="coauthor-explorer" aria-label={t("Co-author map")}>
    <div className="coauthor-tools">
      <p>{t("Select an institute to see who I worked with and which papers we wrote together. Markers use the city listed on each paper.")}</p>
      <div className="search-controls coauthor-search">
        <label className="search-label">
          <span className="sr-only">{t("Search the co-author map")}</span><span aria-hidden="true">⌕</span>
          <input type="search" placeholder={t("Institute, co-author or paper…")} value={query}
            onChange={event => { setQuery(event.target.value); resetArea(); }} />
        </label>
        <label>
          <span className="sr-only">{t("Filter by year")}</span>
          <select value={year} onChange={event => { onYear(event.target.value); resetArea(); }}>
            <option value="all">{t("All years")}</option>
            {years.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
    </div>
    <p className="coauthor-counts" role="status">
      <span>{count(matches.institutes.length, "institute", "institutes")}</span>
      <span>{count(matches.authorCount, "co-author", "co-authors")}</span>
      <span>{count(matches.paperCount, "publication", "publications")}</span>
    </p>
    <div className="coauthor-grid">
      <InstituteAtlas locale={locale} cities={matches.cities} selectedCities={selected ? [selected.city] : cityIds}
        view={view} onView={setView} onSelect={selectCities} onReset={resetArea} t={t} />
      <div className="institute-panel">
        {(selected || cityIds.length > 0) && <button className="institute-back" type="button" onClick={() => { resetArea(); focusDetails(); }}>
          <span aria-hidden="true">←</span> {t("All institutes")}
        </button>}
        <h3 ref={panelTitle} tabIndex={-1}>{selected ? placeLabel(selected, locale) : areaTitle}</h3>
        {selected ? <>
          <p className="institute-place">{placeName(selected.city)} · {count(selected.papers.length, "publication", "publications")}</p>
          <ul className="institute-paper-list" key={selected.id}>
            {selected.papers.map(p => <li key={p.id}>
              <span className="institute-year">{p.year}</span>
              <a href={p.source} target="_blank" rel="noreferrer">{t(p.title)} <span aria-hidden="true">↗</span></a>
              <p>{p.authors.join(", ")}</p>
            </li>)}
          </ul>
        </> : <>
          {cityIds.length > 1 && <p className="institute-place">{cityIds.map(cityLabel).join(" · ")}</p>}
          {listed.length > 0 ? <ul className="institute-directory" key={cityIds.join("/")}>
            {listed.map(i => <li key={i.id}>
              <button type="button" onClick={() => selectInstitute(i)}>
                <span>{placeLabel(i, locale)}<small>{placeName(i.city)} · {count(i.papers.length, "publication", "publications")}</small></span>
                <span aria-hidden="true">→</span>
              </button>
            </li>)}
          </ul> : <div className="institute-empty">
            <p>{t("No institutes match these filters.")}</p>
            <button type="button" className="small-button" onClick={() => { setQuery(""); onYear("all"); resetArea(); }}>{t("Clear filters")}</button>
          </div>}
        </>}
      </div>
    </div>
  </section>;
}
