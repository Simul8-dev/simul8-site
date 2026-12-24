---
sidebar_position: 1
---

# Simul8 - the external platform simulators extension

Simul8 is the Sentin8 extension for the **outside world**. Every external
party the platform and its verticals depend on - mobile networks and SMS
aggregators, card networks and payment schemes, identity verifiers and
providers, certificate authorities, watchlists, market venues, clearing houses
and regulatory portals - is an enrolled service speaking that party's own wire
protocol, driven by a deterministic scenario script, operated from one console.

```mermaid
graph TD
    subgraph control["Control plane"]
        CTRL["Simul8:Control<br/>(scenarios, clock, seeds, run log)"]
    end
    subgraph comms["Communications"]
        MOB["Simul8:Mobile<br/>(modem AT, SMSC, aggregators)"]
        MAIL["Simul8:Mail<br/>(SMTP relay, webhooks)"]
        PUSH["Simul8:Push<br/>(APNs, FCM)"]
    end
    subgraph trust["Trust and identity"]
        PKI["Simul8:Pki<br/>(ACME CA, DNS API)"]
        IDP["Simul8:Identity<br/>(OIDC, SAML)"]
    end
    subgraph money["Money and markets"]
        CARDS["Simul8:Cards<br/>(ISO 8583, 20022, debit, tokens)"]
        PAY["Simul8:Payments<br/>(schemes, bank rails)"]
        CLR["Simul8:Clearing<br/>(CCP, custody, regulatory)"]
        MKT["Simul8:Markets<br/>(ITCH, FIX, OUCH)"]
    end
    subgraph data["Data and open finance"]
        DATA["Simul8:Data<br/>(mdoc, watchlist, collateral)"]
        OB["Simul8:Openbanking<br/>(FDX v6 provider)"]
    end
    CON["Simul8:Console<br/>(operator app)"]

    CON -->|"BFF proxy"| CTRL
    CTRL -.->|"MemBus scenario and clock state"| MOB & MAIL & PUSH & PKI & IDP & CARDS & PAY & CLR & MKT & DATA & OB
```

## The external-party rule

Simul8 is the outside world, not a dependency of the platform. No platform or
vertical service imports Simul8, calls its management API, or holds a
compile-time dependency on it. A consuming service keeps its existing
outside-party adapter unchanged: in a sandbox environment the outside party's
address resolves to the simulator, and the simulator answers the party's
protocol.

Each environment **opts in** by adding the same provider configuration it would
add for the real outside party. Nothing defaults to a simulator.

## The products

| Product | Outside party it stands in for |
|---|---|
| [Control](/docs/products/control) | the control plane: scenarios, clock, seeded world, run log |
| [Mobile](/docs/products/mobile) | GSM modem AT bridge, SMSC, SMS aggregators |
| [Mail](/docs/products/mail) | HTTP SMTP relay gateway, signed webhook receiver |
| [Push](/docs/products/push) | APNs and FCM device-push endpoints |
| [Pki](/docs/products/pki) | upstream ACME CA, DNS provider API |
| [Identity](/docs/products/identity) | enterprise OIDC/SAML identity provider |
| [Cards](/docs/products/cards) | card network, scheme, token service provider |
| [Payments](/docs/products/payments) | payout schemes and bank rails |
| [Data](/docs/products/data) | mobile-document verifier, watchlist, collateral feed |
| [Clearing](/docs/products/clearing) | clearing house, custodian, regulatory portals |
| [Markets](/docs/products/markets) | venue feed, FIX/OUCH order entry |
| [Openbanking](/docs/products/openbanking) | FDX v6 open-finance provider |

## Security

Simul8 inherits the platform's five pillars and adds the guarantees that make a
simulator trustworthy: the external-party rule, per-environment opt-in,
deterministic bytes, fail-closed enablement, and a control plane off the
protocol request path. Read the [security page](/docs/security).
