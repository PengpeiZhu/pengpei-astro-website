import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { articles, articlePath, pageCount } from "../lib/philosophy";
import { formatDate, locales, localeByLanguage, type Locale } from "../lib/locales";
import { translator } from "../lib/site-labels";
import { assetPath, siteUrl } from "../lib/site-path";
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
  const other = article.model && articles.find(entry => entry.model && entry.slug !== slug);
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
      <main id="main" className="article-wrap">
        <nav className="article-links">
          <a href={home + "#philosophy"}>← {t("Philosophy blogs")}</a>
          <a href={pdf} download>{t("Download PDF")} ↓</a>
        </nav>
        <article>
          <header className="article-heading">
            <p className="presentation-format">
              {article.model && article.date && article.dateLabel ? <>
                {article.model} · <time dateTime={article.date}>{formatDate(locale, article.date, article.dateLabel, { year: "numeric", month: "long", day: "numeric" })}</time>
              </> : t("Essay")}
            </p>
            <h1>{t(article.title)}</h1>
            {article.model && <p className="article-subtitle">{t(article.subtitle)}</p>}
            {other && <a href={home + articlePath(other.slug)}>{t("Other edition")} · {other.model} →</a>}
            {!article.model && locale === "en" && <p className="translation-note">Translated from the Chinese original. Quotations are translated from the essay.</p>}
          </header>
          {headings.length > 0 && (
            <details className="article-contents">
              <summary>{t("Contents")}</summary>
              <nav aria-label={t("Contents")}>
                {headings.map((text, i) => <a href={`#section-${i}`} key={text}>{text}</a>)}
              </nav>
            </details>
          )}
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
        <nav className="article-links">
          <a href="#top">{t("Back to top")} ↑</a>
          <a href={pdf} download>{t(article.model ? "Bilingual PDF" : "Chinese PDF")} · {pageCount(article, locale)} ↓</a>
        </nav>
      </main>
    </div>
  );
}
