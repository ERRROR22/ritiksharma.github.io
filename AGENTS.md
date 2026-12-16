# Project Architecture Rules

- Fetch public GitHub profile data client-side through GitHub's public REST API and cache it with TanStack Query, because the page needs only public data and no visitor authentication.
- The interest matcher calls Lovable AI Gateway only from the `recommend-portfolio-items` edge function; validate all input with Zod, allowlist model-returned match IDs against the candidates the client actually sent, and resolve display data only from trusted local sources (`src/data/recommendationProjects.ts`, `usePosts`). The SDK's structured-output helper returns empty for this responses model, so the function accumulates `result.textStream` and parses JSON itself.
- Public project case studies use lazy top-level routes registered in the SPA route table and sitemap so direct visits, real 404 handling, and indexing stay aligned.
- GitHub task statuses use browser localStorage shared by the tracker and Roadmap, keeping the static portfolio editable without backend writes.
- GitHub Pages builds derive Vite's base from the repository name, and the 404 redirect preserves production or pull-request preview prefixes, because Pages serves project sites below nested paths.
- Keep React route paths in `src/data/siteRoutes.ts` and generate matching `dist/<route>/index.html` shells after builds, because GitHub Pages must return HTTP 200 for valid deep links.
