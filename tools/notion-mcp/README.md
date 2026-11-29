# Notion MCP publishing extension

This directory is reserved for the future Notion-to-Markdown publishing workflow. It is intentionally not connected to the Astro runtime.

## Planned flow

1. Select articles marked for publishing in Notion.
2. Read the page and convert supported blocks to Markdown.
3. Download article images, optimize them, and upload to Cloudflare R2.
4. Write a Markdown file to `src/content/blog/` with a stable slug and the existing frontmatter schema.
5. Validate with `pnpm check`, commit the generated content, and push to `main`.
6. Let GitHub Actions build and deploy the static site.
7. Write the published status and final URL back to Notion.

## Security boundary

- Notion tokens and R2 credentials must stay server-side.
- Never place secrets in `PUBLIC_*` environment variables.
- The sync tool should have separate, least-privilege credentials.
- Generated images should use an R2 custom domain referenced through `cover` or Markdown image URLs.

No Notion API token, database ID, or R2 key is included in this repository.
