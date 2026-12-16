export const APP_ROUTES = {
  home: "/",
  blog: "/blog/:slug",
  accessibility: "/accessibility",
  contact: "/contact",
  admin: "/admin",
  now: "/now",
  github: "/github",
  githubTasks: "/github/tasks",
  newsVerify: "/projects/newsverify",
  roadmap: "/roadmap",
} as const;

export const STATIC_PAGE_PATHS = [
  APP_ROUTES.accessibility,
  APP_ROUTES.contact,
  APP_ROUTES.admin,
  APP_ROUTES.now,
  APP_ROUTES.github,
  APP_ROUTES.githubTasks,
  APP_ROUTES.newsVerify,
  APP_ROUTES.roadmap,
] as const;

export const blogPostPath = (slug: string) => `/blog/${encodeURIComponent(slug)}`;