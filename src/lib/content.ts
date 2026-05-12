import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

export interface PageContent {
  frontmatter: {
    title: string;
    description: string;
    lastUpdated: string;
    headerImage?: string;
  };
  body: string;
  html: string;
}

export const getPageContent = async (slug: string): Promise<PageContent> => {
  const filePath = path.join(process.cwd(), "content", `${slug}.md`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const processed = await remark().use(gfm).use(html, { sanitize: false }).process(content);

  return {
    frontmatter: data as PageContent["frontmatter"],
    body: content,
    html: processed.toString(),
  };
};

export interface NewsArticle {
  slug: string;
  frontmatter: {
    title: string;
    date: string;
    summary: string;
  };
  html: string;
}

export const getNewsArticles = async (): Promise<NewsArticle[]> => {
  const newsDir = path.join(process.cwd(), "content", "news");
  const files = fs.readdirSync(newsDir).filter((f) => f.endsWith(".md"));

  const articles = await Promise.all(
    files.map(async (filename) => {
      const raw = fs.readFileSync(path.join(newsDir, filename), "utf-8");
      const { data, content } = matter(raw);
      const processed = await remark().use(gfm).use(html, { sanitize: false }).process(content);

      return {
        slug: filename.replace(/\.md$/, ""),
        frontmatter: data as NewsArticle["frontmatter"],
        html: processed.toString(),
      };
    }),
  );

  return articles.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime(),
  );
};
