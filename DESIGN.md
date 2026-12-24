# Simul8:Site - Detailed Design Document

> The extension's public website at `simul.sentin8.dev`: what it renders, how
> the content is assembled, and what it must never diverge from. Program design
> of record: `design/sentin8-websites-design.md` (WEB §4.5/§5/§6).

## 1. Scope and Context

`sentin8/simul8-site` is a Docusaurus v3 site built on the shared
`@sentin8/site-engine`, deployed to GitHub Pages. It is content and
configuration only: no theme, no harvester, no layouts of its own.

```mermaid
graph TD
    SJ["site.json (unit inventory)"] --> BUILD["docusaurus build"]
    ENGINE["@sentin8/site-engine (pinned tag)"] --> BUILD
    DOCS["docs/** (hand-authored prose)"] --> BUILD
    REPOS["Simul8-dev unit repos (public)"] -- "harvest.mjs" --> REF["docs/reference/ (gitignored)"]
    REF --> BUILD
    SPECS["docs/openapi.json per service"] -- "openapi-api-docs.mjs" --> API["docs/api/{slug}/"]
    API --> BUILD
    BUILD --> PAGES["GitHub Pages (simul.sentin8.dev)"]
```

## 2. Content Map

| Route | Content |
|---|---|
| `/` | Hero with the extension system map · where-to-start strip · product cards · app · SDK · extension pillars · platform showcase |
| `/docs/` | Extension overview - the external-party rule, the product table |
| `/docs/products/{unit}` | Per simulator family: what it stands in for, how an environment adopts it, what it guarantees, plus the harvested DESIGN/BUSINESS/SECURITY dossier |
| `/docs/apps/console` | The operator console: what it demonstrates, who it serves |
| `/docs/sdk/` | `simul8-sdk`: the facade, the contracts, the shared simulator runtime, the safety interlock |
| `/docs/security/` | The extension's own invariants plus the inherited platform pillars |
| `/docs/developers/` · `/docs/samples/` | The development story · first calls through the BFF proxy |
| `/docs/api/{unit}/**` | Interactive API reference generated from each service's `docs/openapi.json` |
| `/docs/reference/{unit}/` | Harvested README/DESIGN/BUSINESS/SECURITY per unit |
| `/privacy` · `/terms` | Legal pages (every footer legal link target) |

## 3. Content Sources

- **`site.json`** - the inventory: `vertical`, `name`, `org`, `domain`, the hero
  fields, `accent`, `pillars`, `units[]`, `apps[]`, `sdks[]`, `showcase[]`,
  `crossrefs[]`.
- **Harvested** - on every build `npm run harvest` resolves each unit's docs
  from a sibling checkout first, then `raw.githubusercontent.com/{org}/{repo}/main/`.
  A missing remote file fails the build: the site never silently trails.
- **Hand-authored** - the pages under `docs/` that describe the extension as a
  whole; a unit's product landing is its own `PRODUCT.md` when the repository
  ships one, otherwise the site's `docs/products/{slug}/index.md`.

## 4. The API Reference

Each service ships `docs/openapi.json` (dumped by
`make openapi` in the `simul8` group repo, the same document the binary serves
at `/openapi.json`). At harvest the engine stages the specs into `openapi/` and
runs `docusaurus gen-api-docs` per unit; the hierarchical sidebar is built from
the generated pages.

## 5. Invariants

1. The site renders exactly what the repositories say - harvested content is
   never hand-edited in this repo.
2. Every unit in `site.json` names a repository that exists and is **public**:
   the harvester reads it at build time, so a private repo fails the deploy.
3. No service counts and no implementation-language names in site prose (the
   digest rule); plain hyphens, never em or en dashes.
4. The build fails on a broken link (`onBrokenLinks: 'throw'`) and on a diagram
   that does not parse.
5. `static/CNAME` pins `simul.sentin8.dev`; the site self-lists in the family
   roster (`simul8` carries its `host` in the engine's `ALL_SITES`).

## 6. Testing Strategy

- `python3 scripts/make-icons.py` measures the markable safe zone and fails a
  cropped icon.
- `make build` is the gate: it runs the harvest, the OpenAPI staging and the
  full Docusaurus build.
- The deployed site is verified in the browser after the Pages deploy.
