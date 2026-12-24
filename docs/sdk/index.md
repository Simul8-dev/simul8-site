---
sidebar_position: 1
---

# simul8-sdk

The namespace facade, the wire contracts, the SDUI page builders, and the
shared simulator runtime every family service is built from.

```rust
use simul8::{control, admin_ui, runtime};
```

## What is in the workspace

| Crate | Role |
|---|---|
| `simul8` (facade) | The namespace every service imports through |
| `simul8-contracts` | The wire vocabulary: simulator, scenario, run, seeded-world, clock |
| `simul8-admin-ui` | SDUI page builders for the operator surface |
| `simul8-runtime` | The shared simulator service skeleton every family is built from |

The runtime crate is the only member that depends on the platform SDK
(`sentin8`). Contracts and admin-ui stay dependency-light so a consumer can
adopt the vocabulary without the platform stack.

## The shared simulator runtime

Every family service is built from the same skeleton so it can be tested once
and never drifts: the service state, the certificate-first authentication, the
tenant-context transaction, the scenario cache fed by MemBus, the run recorder,
the safety interlock (`gate_protocol`), and the SDUI page builders. A family
service supplies only its protocol handlers, its scene scripts, and its
registration data.

## The safety interlock

`gate_protocol` is the one call every protocol handler makes: a simulator
answers only where the environment opted in and enabled the simulator, and
otherwise refuses with 503 `simulator_disabled`. The interlock reads the
family's own enabled row, so a disable takes effect without a restart.

## Deep dive

- [simul8-sdk reference](/docs/reference/sdk/) - harvested from
  `Simul8-dev/simul8-sdk`.
