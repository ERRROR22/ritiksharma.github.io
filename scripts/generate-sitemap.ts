// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

import { blogPosts } from "../src/data/blogPosts";
import { APP_ROUTES, blogPostPath } from "../src/data/siteRoutes";

const BASE_URL = "https://ritiksharma.lovable.app";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: string;
}

/** "Aug 05, 2026" -> "2026-08-05" (authoritative per-post publish date). */
const toIsoDate = (value: string): string | undefined => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
};

const entries: SitemapEntry[] = [
  { path: APP_ROUTES.home, changefreq: "weekly", priority: "1.0" },
  { path: APP_ROUTES.accessibility, changefreq: "yearly", priority: "0.3" },
  { path: APP_ROUTES.contact, changefreq: "monthly", priority: "0.8" },
  { path: APP_ROUTES.github, changefreq: "weekly", priority: "0.8" },
  { path: APP_ROUTES.githubTasks, changefreq: "monthly", priority: "0.4" },
  { path: APP_ROUTES.now, changefreq: "weekly", priority: "0.6" },
  { path: APP_ROUTES.roadmap, changefreq: "weekly", priority: "0.5" },
  { path: APP_ROUTES.newsVerify, changefreq: "monthly", priority: "0.8" },
  ...blogPosts.map((post) => ({
    path: blogPostPath(post.slug),
    lastmod: toIsoDate(post.date),
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
];

function generateSitemap(items: SitemapEntry[]) {
  const urls = items.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
