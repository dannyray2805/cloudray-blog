# Cloudray

Cloudray is a static Astro blog for practical notes on cloud infrastructure, virtualisation, end-user computing and accelerated computing. Published article text and media are stored locally as Markdown and static assets.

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

## Imported archive

The migration utility can be rerun with `npm run migrate:wordpress`. It imports published posts, copies article media into `public/assets/wordpress`, and rewrites internal links to native article routes. The two WordPress pages were also reviewed: the About page is represented by the native About section, and the empty Virtualisation Blogs page is now a native article index.

## Build and preview

```powershell
npm run build
npm run preview
```

## Hosting

The site is configured for the free GitHub Pages project URL:

`https://dannyray2805.github.io/cloudray-blog/`

The `.github/workflows/deploy.yml` workflow builds the static site and deploys `dist/` on pushes to `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions** for the repository.
