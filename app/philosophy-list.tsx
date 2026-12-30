import { localeByLanguage, type Locale } from "../lib/locales";
import { articles, articlePath, pageCount } from "../lib/philosophy";
import { translator } from "../lib/site-labels";
import { ArticleLabel } from "./article-label";
import { assetPath } from "../lib/site-path";

export function PhilosophyList({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const newTab = <span className="sr-only"> {t("(opens in a new tab)")}</span>;
  return (
    <ol className="presentation-list">
      {articles.map(article => {
        const media = assetPath(`/philosophy/${article.slug}`);
        const title = t(article.title);
        const edition = article.model ? `${title} · ${article.model}` : title;
        return (
          <li className="presentation-row" key={article.slug}>
            <div>
              <ArticleLabel article={article} locale={locale} />
              <h3>
                <a href={assetPath(localeByLanguage(locale).path + articlePath(article.slug))} target="_blank" rel="noreferrer">
                  {title}{article.model && <span className="sr-only"> · {article.model}</span>} <span aria-hidden="true">↗</span>{newTab}
                </a>
              </h3>
              <p className="presentation-event">{t(article.subtitle)}</p>
              <p className="presentation-date">{t("English and Chinese")}</p>
            </div>
            <a className="presentation-material" href={media + ".pdf"} download
              aria-label={`${t("Download PDF")} · ${edition} · ${t(article.model ? "Bilingual PDF" : "Chinese PDF")}`}>
              <img src={media + ".jpg"} width={article.preview[0]} height={article.preview[1]} alt="" loading="lazy" />
              <span>{article.model ? "PDF · " + pageCount(article, locale) : t("Chinese PDF")} <span aria-hidden="true">↓</span></span>
            </a>
          </li>
        );
      })}
      <li className="presentation-row">
        <div>
          <p className="presentation-format">{t("Further reading")}</p>
          <h3><a href="https://plato.stanford.edu/entries/possible-worlds/" target="_blank" rel="noreferrer" hrefLang="en">
            <span lang="en">Possible Worlds</span> <span aria-hidden="true">↗</span>{newTab}
          </a></h3>
          <p className="presentation-event">Christopher Menzel<br/><cite>{t("Stanford Encyclopedia of Philosophy")}</cite></p>
          <p className="presentation-date">{t("English only")}</p>
        </div>
        <a className="presentation-material" href="https://leibniz.stanford.edu/friends/preview/possible-worlds/" target="_blank" rel="noreferrer" hrefLang="en">
          <span className="reading-cover" aria-hidden="true" lang="en"><span>Possible<br/>Worlds</span><small>Christopher Menzel</small></span>
          <span>{t("SEP PDF (members)")} <span aria-hidden="true">↗</span>{newTab}</span>
        </a>
      </li>
    </ol>
  );
}
