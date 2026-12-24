---
sidebar_position: 1
---

# Security

Simul8 inherits the [Sentin8 security model](https://sentin8.dev/docs/security)
by construction - every service runs the platform's authorization pipeline,
connects to PostgreSQL through certificate-only identity, and stores every table
behind FORCE RLS on `env_id`.

This page covers what the extension adds on top of that model - the guarantees
that exist because the simulator is deliberately a stand-in for the outside
world.

## The extension's own invariants

1. **The external-party rule.** No platform or vertical service imports Simul8,
   calls its management API, or holds a compile-time dependency on it. A
   simulator stands in at the outside party's own address and protocol; the
   consuming service's existing adapter is unchanged. Only the operator console
   and Sentin8:Dash, through Sentin8:BFF, call a Simul8 management surface.

2. **Each environment opts in.** An environment adopts a simulator by adding
   the same provider configuration it would add for the real outside party - a
   provider row, a modem row, an upstream directory URL, an enterprise
   connection, an integration. Nothing defaults to a simulator; an environment
   with no such configuration reaches the real party or fails as today.

3. **Determinism by contract.** A scenario is a pure script: no wall clock, no
   randomness in the script core, the same inputs produce the same bytes. A
   test can rely on the bytes, and a run can be replayed.

4. **Fail closed, never counterfeit.** A simulator answers only where the
   environment enabled it and otherwise refuses with a typed 503
   `simulator_disabled` - it never pretends to succeed. A simulator holds no
   production credential and never mints a real identity, token, or
   certificate.

5. **The control plane stays off the protocol request path.** Scenario and
   clock state reach the family services over MemBus and are cached there, so a
   protocol handler never waits on the control plane.

6. **Isolation in storage.** Every tenant table is `ENABLE`d and `FORCE`d
   through row-level security; `env_id` scopes every simulator, scenario, seed
   row, and run. No service reads another service's tables; cross-schema grants
   are zero by design.

## What is audited

Every simulated interaction is marked simulated and recorded in the run log; a
disabled simulator refuses rather than answering; and every operator mutation is
journaled, so the question "what did this environment see from this outside
party, and who turned that on" has one recorded answer.

Read the platform's five pillars at
[sentin8.dev/docs/security](https://sentin8.dev/docs/security).
