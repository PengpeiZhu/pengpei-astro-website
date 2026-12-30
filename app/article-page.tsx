import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { articles, articlePath, pageCount } from "../lib/philosophy";
import { formatDate, locales, localeByLanguage, type Locale } from "../lib/locales";
import { translator } from "../lib/site-labels";
import { assetPath, siteUrl } from "../lib/site-path";
import { ArticleLabel } from "./article-label";
import { Contents, ReaderPanel } from "./article-navigation";
import { ReadAloud } from "./read-aloud";
import { SiteHeader } from "./site-header";
import "./article.css";

export type ArticleRoute = { params: Promise<{ slug: string }> };

export function articleParams() {
  return articles.map(({ slug }) => ({ slug }));
}

function findArticle(slug: string) {
  const article = articles.find(article => article.slug === slug);
  if (!article) notFound();
  return article;
}

export function articleMetadata(slug: string, locale: Locale): Metadata {
  const article = findArticle(slug);
  const t = translator(locale);
  const title = [t(article.title), article.model, "Pengpei Zhu"].filter(Boolean).join(" · ");
  const description = t(article.subtitle);
  const canonical = siteUrl(localeByLanguage(locale).path + articlePath(slug));
  return {
    title, description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map(({ lang, path }) => [lang, siteUrl(path + articlePath(slug))])),
        "x-default": siteUrl("/" + articlePath(slug)),
      },
    },
    openGraph: {
      title, description, url: canonical, type: "article",
      images: [siteUrl(`/philosophy/${slug}.jpg`)],
    },
  };
}

// The December essay has a single five-claim graph. Keep its source labels
// selectable and let them wrap at the reader's text size.
function ClaimDiagram({ source, locale }: { source: string; locale: Locale }) {
  const t = translator(locale);
  const nodes = new Map(Array.from(source.matchAll(/(\w+)\["([^"]+)"\]/g), m => [m[1], m[2]]));
  const inputs = Array.from(source.matchAll(/^(?: +)(\w+)\[.+?\] -\.-> (C\d+)/gm));
  const edges = new Map(Array.from(source.matchAll(/(C\d+) --> (C\d+)/g), m => [m[2], m[1]]));
  if (inputs.length !== 5 || nodes.size !== 10 || edges.size !== 4) throw new Error("Check the Na I D diagram.");
  return (
    <figure className="claim-graph">
      <div className="claim-row claim-labels"><span>{t("Claims")}</span><span>{t("Inputs and assumptions")}</span></div>
      {inputs.map(([, input, claim]) => (
        <div className="claim-row" key={claim} data-claim={claim}>
          <div className="claim">
            {edges.has(claim) && <span className="sr-only">{t("Uses")} {edges.get(claim)}. </span>}
            {nodes.get(claim)}
          </div>
          <div className="assumption"><span className="sr-only">{t("Inputs and assumptions")}. </span>{nodes.get(input)}</div>
        </div>
      ))}
    </figure>
  );
}

export function ArticlePage({ slug, locale }: { slug: string; locale: Locale }) {
  const article = findArticle(slug);
  const t = translator(locale);
  const home = assetPath(localeByLanguage(locale).path);
  const pdf = assetPath(`/philosophy/${slug}.pdf`);
  const editions = article.series ? articles.filter(item => item.series === article.series) : [];
  const others = articles.filter(item => item.slug !== slug && !editions.includes(item));
  const source = readFileSync(join(process.cwd(), "content", "philosophy", article.slug, locale + ".md"), "utf8");
  const headings = Array.from(source.matchAll(/^## (.+)$/gm), ([, text]) => text);
  const subheadings = Array.from(source.matchAll(/^### (.+)$/gm), ([, text]) => text);
  const content = source.replace(/\[(\d+(?:,\d+)*)\](?!\()/g, (_, group: string) =>
    group.split(",").map(n => `[\\[${n}\\]](#ref-${n})`).join(" "));
  const lines = content.split("\n");

  return (
    <div className="reader" id="top">
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <SiteHeader locale={locale} home={home} destination={articlePath(slug)} />
      <div className="reader-grid">
        <ReaderPanel side="left" title={t(headings.length ? "Contents" : "Philosophy blogs")}>
          <a className="reader-home" href={home + "#philosophy"}>← {t("Philosophy blogs")}</a>
          {editions.length > 1 && (
            <nav className="reader-editions" aria-label={t("Editions")}>
              <h2>{t("Editions")}</h2>
              {editions.map(entry => (
                <a key={entry.slug} href={home + articlePath(entry.slug)} aria-current={entry.slug === slug ? "page" : undefined}>
                  <strong>{entry.model}</strong>
                  {entry.date && entry.dateLabel && <time dateTime={entry.date}>
                    {formatDate(locale, entry.date, entry.dateLabel, { year: "numeric", month: "short", day: "numeric" })}
                  </time>}
                </a>
              ))}
            </nav>
          )}
          {headings.length > 0 && <Contents title={t("Contents")} headings={headings}/>}
        </ReaderPanel>
        <main id="main">
          <article>
            <header className="article-heading">
              <div className="article-meta">
                <a href={home + "#philosophy"}>{t("Philosophy Blog")}</a>
                <ArticleLabel article={article} locale={locale} />
              </div>
              <h1>{t(article.title)}</h1>
              {article.model && <p className="article-subtitle">{t(article.subtitle)}</p>}
              {!article.model && locale === "en" && <p className="translation-note">Translated from the Chinese original. Quotations are translated from the essay.</p>}
            </header>
            <div className="reader-tools">
              <ReadAloud locale={locale} />
              <a className="reader-pdf" href={pdf} download aria-label={t("Download PDF")}>
                <span className="pdf-full">{t(article.model ? "Bilingual PDF" : "Chinese PDF")} · {pageCount(article, locale)}</span>
                <span className="pdf-short">PDF</span> ↓
              </a>
            </div>
            <div className="article-prose">
              <Markdown skipHtml components={{
                h2: ({ children }) => <h2 id={`section-${headings.indexOf(String(children))}`}>{children}</h2>,
                h3: ({ children }) => <h3 id={`topic-${subheadings.indexOf(String(children))}`}>{children}</h3>,
                pre: ({ node, children }) => {
                  const code = node?.children[0];
                  if (code?.type === "element" && code.properties.className?.toString() === "language-mermaid" && code.children[0]?.type === "text") {
                    return <ClaimDiagram source={code.children[0].value} locale={locale} />;
                  }
                  return <pre>{children}</pre>;
                },
                li: ({ node, children }) => {
                  const number = node?.position && lines[node.position.start.line - 1].match(/^(\d+)\. /)?.[1];
                  return <li id={number ? "ref-" + number : undefined}>{children}</li>;
                },
              }}>{content}</Markdown>
            </div>
          </article>
        </main>
        <ReaderPanel side="right" title={t("Other articles")}>
          <a href={home} className="reader-home">← {t("Back to homepage")}</a>
          <nav className="reader-related" aria-label={t("Other articles")}>
            <h2>{t("Other articles")}</h2>
            {others.map(entry => (
              <a key={entry.slug} href={home + articlePath(entry.slug)}>
                {t(entry.title)}{entry.model && <small>{entry.model}</small>}
              </a>
            ))}
            <a href="https://plato.stanford.edu/entries/possible-worlds/" target="_blank" rel="noreferrer" hrefLang="en">
              <span lang="en">Possible Worlds ↗</span>
              <small>Christopher Menzel · {t("English only")}</small>
            </a>
          </nav>
        </ReaderPanel>
      </div>
      <a className="back-to-top" href="#top" aria-label={t("Back to top")}>
        <span className="back-to-top-arrow" aria-hidden="true">↑</span>
        <span className="back-to-top-label">{t("Back to top")}</span>
      </a>
    </div>
  );
}
