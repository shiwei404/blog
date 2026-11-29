# Project Guidelines

- Keep page CSS in `src/styles/global.css`.
- Keep blog content in `src/content/blog/` with the frontmatter defined in `src/content.config.ts`.
- Keep tool records in `src/data/tools.ts`.
- Keep personal links and site-wide copy in `src/data/site.ts` or environment variables.
- Run `pnpm check` and `pnpm build` before publishing.
- Do not commit secrets. Notion and R2 credentials belong in a server-side environment or GitHub Secrets.
