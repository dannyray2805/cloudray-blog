# Cloudray

Cloudray is a static Astro blog for practical notes on cloud infrastructure, virtualisation, end-user computing and accelerated computing. It preserves links to the original WordPress archive while making future articles portable Markdown files.

## Local development

Requires Node.js 22.23.4 or newer.

```powershell
npm ci
npm run dev
```

## Write an article

1. Copy `src/content/blog/_TEMPLATE.md` to a new file, using a lowercase, hyphenated filename such as `cloud-cost-controls.md`.
2. Update the frontmatter title, publication date, summary, category and tags.
3. Keep `draft: true` while writing. Set it to `false` (or remove the field) when ready to publish.
4. Write the article body in Markdown and commit the file to `main`.

The site builds article pages, the archive, an RSS feed and a sitemap from these files. Every push to `main` triggers the GitHub Pages deployment workflow.

## Historical archive

The five sample entries are archive summaries linking to their original WordPress posts. Their original dates are retained and dated technology guidance is labelled as historical. The old WordPress site is not modified.

## Build and preview

```powershell
npm run build
npm run preview
```

## Hosting

The site is configured for the free GitHub Pages project URL:

`https://dannyray2805.github.io/cloudray-blog/`

The `.github/workflows/deploy.yml` workflow builds the static site and deploys `dist/` on pushes to `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions** for the repository.
