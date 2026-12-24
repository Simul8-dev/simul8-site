# Simul8:Site - Business Requirements & Functionality

> Audience: product owners, sales engineers, and anyone evaluating what the
> Simul8 public website **does for the business**. For the architecture read
> `DESIGN.md`.

## 1. Business Purpose

- **One public front door for the outside world.** Every simulator family the
  extension ships is described, with its wire protocol and its guarantees, in
  one place a developer or evaluator can read.
- **Show the external-party rule.** A reader must be able to answer "does a
  consuming service depend on Simul8?" from the landing page alone: it does
  not - the simulator stands in at the party's address.
- **Make the safety story legible.** Determinism, per-environment opt-in,
  fail-closed enablement, and a control plane off the request path are
  guarantees, not features; the site states them as such.
- **Never drift from the code.** Architecture, business rules, and API surfaces
  are harvested from the public repositories on every build.

## 2. Business Scope

| Capability | What it does |
|---|---|
| Product tour | The extension overview with the family map and the product table |
| Per-family dossier | For each simulator family: what it stands in for, how an environment adopts it, what it guarantees, plus the harvested design and business detail |
| API explorer | The interactive reference generated from each service's own OpenAPI document |
| Security page | The extension's invariants plus the inherited platform pillars |
| Developer and sample pages | The development story and first calls against a running fleet |
| Legal pages | The site's own privacy policy and terms of service |

## 3. Business Rules

1. The site is static: no cookies, no third-party trackers, no analytics.
2. Harvested content is never edited here - the repositories are the source of
   truth, and a missing document fails the build.
3. A unit appears on the site only when its repository is public, because the
   build harvests it over the network.
4. The site names no service counts and no implementation languages in prose.
5. The site is listed in the Sentin8 family roster beside the other extension,
   at `simul.sentin8.dev`.

## 4. Target-User Roles & Use Cases

| Persona | What they do with the site |
|---|---|
| Developer | Reads what a simulator speaks and points their provider configuration at it |
| QA / test engineer | Checks the determinism and enablement guarantees before building on them |
| Architect / evaluator | Verifies the external-party rule and the security posture |
| Solutions engineer | Shows a customer the full simulated business flow |

## 5. Acceptance Criteria

1. Every simulator family in `site.json` has a product dossier with its
   harvested design, business rules and security pages.
2. Each service with an OpenAPI document renders an interactive API reference.
3. The build fails on a broken link or a malformed diagram.
4. The site deploys to GitHub Pages at `simul.sentin8.dev` on every push to
   `main`.
5. The family navbar dropdown and footer list Simul8 on every sibling site.
