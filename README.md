# simul8-site

**Website: [simul.sentin8.dev](https://simul.sentin8.dev/)** - the rendered site
this repo builds and deploys.

The Simul8 extension's public website - every simulator family, the operator
console, the SDK, the extension's own invariants, and the inherited security
posture.

Built with Docusaurus on the shared
[`@sentin8/site-engine`](https://github.com/Sentin8/sentin8-site-engine). This
repository is content and configuration only: the theme, the layouts, the
landing-page components and the harvest pipeline all arrive from the engine as
a pinned npm dependency.

## How the content is assembled

Three sources feed the site, and each is the authority for what it contributes.

**`site.json`** is the inventory: the extension's identity, its hero copy, its
pillars, and one entry per unit - each naming the repository to harvest from.

**Harvested pages.** On every build, `npm run harvest` pulls `README.md`,
`DESIGN.md`, `BUSINESS.md` and `SECURITY.md` from each unit's own repository and
renders them as reference pages. The repositories stay the source of truth; this
site never edits a harvested document.

**`docs/` prose.** The landing pages, the security summary, the developer
quickstart and the samples are written here, because they describe the extension
as a whole rather than one unit.

The API explorer is built from `docs/openapi.json` in each service repository -
the same document the binary emits with
`--print-registration --section=openapi`. The document a client browses is the
one the service serves.

## Local development

```bash
make install    # npm install
make harvest    # pull the unit docs (needs network, or sibling checkouts)
make start      # dev server
make build      # production build
```

The harvester resolves a unit's documents from a sibling checkout first
(`../../simul8-cards/`), then over the network. Working inside the `simul8` tree
therefore needs no network for the harvest.

## Brand assets

The mark exists once, at `static/img/simul8-logo.{svg,png}`, copied from
`simul8/logo/`. Every icon is a resize or a composite of that PNG, so changing
the logo is one file plus `make brand`.

```bash
make icons      # favicons, touch icon, manifest icons, favicon.ico
make og-card    # the 1200x630 social card
make brand      # both
```

## Deployment

`static/CNAME` pins the custom domain, and `.github/workflows/ci.yml` calls the
shared Sentin8 site lane, which harvests, builds and publishes to GitHub Pages on
every push to `main`. The DNS record for `simul.sentin8.dev` pointing at GitHub
Pages is the one operator step.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.

---

**Architecture & Design:** Simul8:Site and its underlying concepts were designed
by [Hamid Jahanzad](https://www.linkedin.com/in/hamidjahanzad/).
