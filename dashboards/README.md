# Dashboards directory

Public example dashboards built with YourQL, listed on `/dashboards/`.

## Conventions for every dashboard page

1. **One folder per dashboard.** `dashboards/<slug>/index.html` — never a loose file in this directory. The slug is lowercase, hyphenated (e.g. `ai-skill-demand-vs-salary-trade-off`).
2. **"All dashboards" back button at the top.** Every page links back to `/dashboards/` with `<a href="/dashboards/">← All dashboards</a>` in a `.yq-backbar`, placed as the first element inside the page wrapper. Style it to match the dashboard's own design system (fonts, colors, borders) — do not import site-wide CSS; each dashboard is fully self-contained.
3. **Self-contained HTML.** Inline all CSS/JS and embed data (`__yourqlApply` payload or equivalent). No external dependencies except `/favicon.svg`. The page must work when opened directly from disk.
4. **Head metadata.** Include, in this order: `<title>… | YourQL</title>` (or a descriptive title), `<meta name="description">`, `og:title`, `og:type=website`, and the favicon link.
5. **Theme-neutral where possible.** Respect the viewer's environment; if the dashboard defines its own palette, keep it consistent within the page.

## Adding a new dashboard

1. Create `dashboards/<slug>/index.html` following the conventions above (copy an existing dashboard as a starting point).
2. Add a thumbnail screenshot at `images/dashboard-<slug>.png`.
3. Register it in the `DASHBOARDS` array in `dashboards/index.html`:

```js
{
  title: "Human-readable title",
  description: "One-sentence description of what the dashboard shows.",
  href: "/dashboards/<slug>/",
  thumbnail: "/images/dashboard-<slug>.png"
}
```

4. Commit and push to `main` — GitHub Pages deploys automatically.