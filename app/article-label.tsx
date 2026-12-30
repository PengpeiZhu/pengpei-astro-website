import { formatDate, type Locale } from "../lib/locales";
import type { Article } from "../lib/philosophy";
import { translator } from "../lib/site-labels";

export function ArticleLabel({ article, locale }: { article: Article; locale: Locale }) {
  const t = translator(locale);
  const { model, date, dateLabel } = article;
  if (!model || !date || !dateLabel) return <p className="presentation-format">{t("Essay")}</p>;
  return (
    <p className="presentation-format">
      {t("Dialogue memo with {model}").replace("{model}", model)} ·{" "}
      <time dateTime={date}>{formatDate(locale, date, dateLabel, { year: "numeric", month: "long", day: "numeric" })}</time>
    </p>
  );
}
