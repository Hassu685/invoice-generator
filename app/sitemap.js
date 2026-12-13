import { siteConfig, absoluteUrl } from "@/lib/siteConfig";
import { articles } from "@/lib/blog";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/blog",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date("2026-09-19"),
  }));

  // New tool pages
  const toolEntries = [
    {
      url: absoluteUrl("/salary-slip-generator"),
      lastModified: new Date("2026-12-05"),
    },
    {
      url: absoluteUrl("/quotation-maker"),
      lastModified: new Date("2026-12-13"),
    },
  ];

  const articleEntries = articles.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: new Date(
      article.updatedAt || article.publishedAt
    ),
  }));

  return [...staticEntries, ...toolEntries, ...articleEntries];
}