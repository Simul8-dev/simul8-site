---
sidebar_position: 1
---

# Developers - building on simul8

## The single-repo story

Clone any simul8 service and build - the platform SDK and the simul8 SDK arrive
as pinned git dependencies:

```bash
git clone https://github.com/Simul8-dev/simul8-cards.git
cd simul8-cards
cargo build
cargo test
```

## The extension lifecycle

```bash
make init        # create the simul8 database, apply every service's SQL
make enroll      # register services, scopes, admin UIs, triggers
make start       # captain spawns the fleet
make status      # show this extension's services in the captain fleet
```

No migration code exists - greenfield: a schema change rewrites the init SQL
and re-runs `make init`.

## Point an environment at a simulator

The extension is the outside world, so an environment adopts a simulator by
configuring it the same way it configures the real party. A sandbox
environment's provider row points at the simulator; the consuming service's
adapter is unchanged.

```bash
make -C ../sentin8 build-cli
# then, against a running fleet:
curl -s -X POST https://control.simul8.{env}.{org}.example.com/v1/provider-configs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"family":"cards","provider_kind":"card_network","enabled":true}'
```

A simulator answers only where it is enabled for the environment; a disabled
simulator refuses with a typed 503 rather than pretending to succeed.

## Emit and read the registration

Nothing about a simulator is compiled into the platform. Each service's
registration is emitted by its own binary:

```bash
./simul8-cards --print-registration --section=service
./simul8-cards --print-registration --section=admin_scopes
./simul8-cards --print-registration --section=openapi > docs/openapi.json
```

`catalog.json` names each service's binary and database environment variable;
each service's own `service-registration.json` carries its identity, subdomain,
health path, exposure, and start priority.

## Talk to a simulator

Every service speaks the same authentication contract: a workload presents its
enrolled client certificate, an operator presents a bearer token, and the
resulting context carries the tenant every query is scoped to.

```bash
curl -s https://cards.simul8.{env}.{org}.example.com/v1/health
# {"status":"ok","service":"simul8:cards"}
```

## Integration surface

- **Rust**: `simul8-sdk` - the contracts and the shared simulator runtime; see
  the [SDK page](/docs/sdk/)
- **The party's own protocol**: HTTP, TCP, ISO 8583, FIX/OUCH, AT commands -
  whatever the outside party speaks
- **Events**: `simul8:{service}:{resource}:{operation}` over Sentin8:Bus
- **Operator surfaces**: the console and the SDUI admin pages

## Deep dive

Every service's full docs live in its [reference section](/docs/reference/) -
harvested from the public repositories at build time.
