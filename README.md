# unset-website

Promotional marketing site for **Unset** — workflow-first positioning, six static pages.

## Stack

- [Astro](https://astro.build) (minimal template, TypeScript strict)
- CSS tokens — clinical green palette, no framework

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — Revision 1.1 hero, pipeline strip, demo placeholder |
| `/product` | Product features, audience, DS artifact path (secondary) |
| `/platform` | Architecture, 8-stage lifecycle map, trust levels |
| `/pricing` | Free · Team · Enterprise tiers (dead CTAs) |
| `/docs` | Quick start, MCP tools, workflow map |
| `/about` | Principles, author |

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
npm run preview  # preview production build
```

## Content source

- Copy truth: `~/Projects/Claude-Research-Agent/projects/unset/website/specs/promotional-website-plan.md`
- Validated home fields: `content/home.json` (from vault `home-pass.json`)
- Stitch project `7074761554730238263` — visual reference only (phase closed)

## Related repos

- [unset](https://github.com/3dyonic/unset) — scaffold + MCP (main product repo)
- [Claude-Research-Agent](https://github.com/3dyonic/Claude-Research-Agent) — research vault

## CTAs

Product CTAs (`Get started`, `Open console`, `Start free trial`, `Contact sales`) are **dead links** (`href="#"`, `preventDefault`) until console/signup exists.
