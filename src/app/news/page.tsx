import { type Metadata } from "next";
import { PageHeader } from "~/components/PageHeader";
import { getNewsArticles } from "~/lib/content";

export const metadata: Metadata = {
  title: "News & Updates",
};

export default async function NewsPage() {
  const articles = await getNewsArticles();

  return (
    <>
      <PageHeader
        title="News & Updates"
        description="Latest announcements and press releases from the Florida Forward Initiative."
        breadcrumbs={[{ label: "News" }]}
        headerImage="/images/news/initiative-launched.png"
      />

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="space-y-8">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="rounded-lg border border-border/60 bg-white p-8"
            >
              <time
                className="text-xs font-semibold uppercase tracking-wide text-accent"
                dateTime={article.frontmatter.date}
              >
                {new Date(article.frontmatter.date + "T12:00:00").toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="mt-3 text-xl font-semibold text-text">
                {article.frontmatter.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-text-muted">
                {article.frontmatter.summary}
              </p>
              <details className="mt-5">
                <summary className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Read full release
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </summary>
                <div
                  className="prose prose-sm mt-4 max-w-none border-t border-border/40 pt-4
                    prose-headings:font-bold prose-headings:text-text
                    prose-h2:mt-6 prose-h2:mb-3 prose-h2:text-lg
                    prose-p:text-text-muted prose-p:leading-relaxed
                    prose-li:text-text-muted prose-strong:text-text
                    prose-img:w-full prose-img:rounded-lg prose-img:shadow-sm"
                  dangerouslySetInnerHTML={{ __html: article.html }}
                />
              </details>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
