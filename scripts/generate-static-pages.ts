import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

import { blogPosts } from "../src/data/blogPosts";
import { blogPostPath, STATIC_PAGE_PATHS } from "../src/data/siteRoutes";

const distDirectory = resolve("dist");
const indexFile = resolve(distDirectory, "index.html");
const routePaths = [
  ...STATIC_PAGE_PATHS,
  ...blogPosts.map((post) => blogPostPath(post.slug)),
];

for (const routePath of routePaths) {
  const routeDirectory = resolve(distDirectory, routePath.replace(/^\/+|\/+$/g, ""));
  mkdirSync(routeDirectory, { recursive: true });
  copyFileSync(indexFile, resolve(routeDirectory, "index.html"));
}

console.log(`Generated ${routePaths.length} static route pages for HTTP 200 deep links`);