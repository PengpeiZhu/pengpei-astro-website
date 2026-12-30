import type { Locale } from "./locales";

export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  series?: string;
  model?: string;
  date?: string;
  dateLabel?: string;
  pages: number;
  preview: [number, number];
};

export const articles: Article[] = [
  {
    slug: "astronomy-after-the-agent-2026-12",
    series: "astronomy-after-the-agent",
    title: "Astronomy After the Agent",
    subtitle: "Automation, the division of research work and scientific understanding",
    model: "GPT 6.3",
    date: "2026-12-30",
    dateLabel: "2026 Dec. 30th",
    pages: 25,
    preview: [447, 632],
  },
  {
    slug: "astronomy-after-the-agent-2026-09",
    series: "astronomy-after-the-agent",
    title: "Astronomy After the Agent",
    subtitle: "Human Roles When Scientific Discovery Becomes Automated",
    model: "GPT 5.6",
    date: "2026-09-11",
    dateLabel: "2026 Sep. 11th",
    pages: 13,
    preview: [447, 632],
  },
  {
    slug: "nietzsche-and-emerson",
    title: "Nietzsche and Emerson on the Past",
    subtitle: "On memory, moods and temperament in Emerson’s Experience",
    pages: 1,
    preview: [459, 594],
  },
];

export function articlePath(slug: string) {
  return `philosophy/${slug}/`;
}

export function pageCount(article: Article, locale: Locale) {
  if (locale === "en") return article.pages === 1 ? "1 page" : `${article.pages} pages`;
  return `${article.pages} ${locale === "zh-Hans" ? "页" : "頁"}`;
}
