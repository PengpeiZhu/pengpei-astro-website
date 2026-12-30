import { ArticlePage, articleMetadata, articleParams } from "../../../../article-page";
import { chineseLocale } from "../../locale";

type Route = { params: Promise<{ language: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = articleParams;

export async function generateMetadata({ params }: Route) {
  return articleMetadata((await params).slug, await chineseLocale(params));
}

export default async function Page({ params }: Route) {
  return <ArticlePage slug={(await params).slug} locale={await chineseLocale(params)} />;
}
