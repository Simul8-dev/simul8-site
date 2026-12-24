---
sidebar_position: 1
---

# Samples

First calls against a running Simul8 deployment, from cURL - through the BFF
proxy, where the operator path lives.

## 1. Register a simulator for an environment

```bash
curl -s -X POST https://bff.{env}.{org}.example.com/proxy/control/v1/simulators \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"family":"cards","simulator":"card_network","enabled":true}'
```

## 2. Configure a simulator as the environment's provider (the opt-in)

The same shape an environment uses for the real outside party:

```bash
curl -s -X POST https://bff.{env}.{org}.example.com/proxy/control/v1/provider-configs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "family": "cards",
    "provider_kind": "card_network",
    "config": {"base_url": "https://cards.simul8.{env}.{org}.example.com"},
    "enabled": true
  }'
```

The record is published over MemBus and the family service's gate rows follow.

## 3. Register and activate a scenario

```bash
curl -s -X POST https://bff.{env}.{org}.example.com/proxy/control/v1/scenarios \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "family": "cards",
    "simulator": "card_network",
    "name": "approve-visa",
    "script": {"outcome": "approve", "response_code": "00"}
  }'
```

## 4. Advance the simulated clock

```bash
curl -s -X POST https://bff.{env}.{org}.example.com/proxy/control/v1/clock/advance \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"seconds": 300}'
```

## 5. Play a card authorisation

The simulator stands in at the outside party's address, so the call is the
protocol's own:

```bash
curl -s -X POST https://cards.simul8.{env}.{org}.example.com/v1/iso8583/authorise \
  -H 'Content-Type: application/json' \
  -d '{"mti":"0100","pan":"4111111111111111","amount":"1000","currency":"978","scene":"Approve"}'
```

## 6. Read the message log

```bash
curl -s "https://bff.{env}.{org}.example.com/proxy/control/v1/seeds" \
  -H "Authorization: Bearer $TOKEN"
```

## 7. From Dart (the console pattern)

```dart
final ctx = await fetchRuntimeContext();
final bff = Bff8ApiClient(origin: ctx.origin);

final simulators = await bff.get('control', '/v1/simulators');
```

## 8. From Rust (a consuming service's own adapter)

```rust
// The consuming service does not change: its existing outside-party client
// simply points at the simulator's address for a sandbox environment.
let response = card_network_client
    .authorise(AuthoriseRequest { /* ... */ })
    .await?;
```

Simul8 is never imported by a consuming service; the address is configuration.
