import { ArticlePage, articleMetadata, articleParams, type ArticleRoute } from "../../../article-page";

export const dynamicParams = false;
export const generateStaticParams = articleParams;

export async function generateMetadata({ params }: ArticleRoute) {
  return articleMetadata((await params).slug, "en");
}

export default async function Page({ params }: ArticleRoute) {
  return <ArticlePage slug={(await params).slug} locale="en" />;
}
