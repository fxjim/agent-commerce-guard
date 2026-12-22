---
name: buy-agent-commerce-guard
description: Inspect and buy the Agent Commerce Guard 1 USDC Base launch pass through an authorized x402 client or checkout wallet. Use when a user wants to evaluate the offer, confirm payment details, purchase the package, verify a Base transaction, or unlock the paid download. Require explicit approval before any payment and never request wallet secrets.
---

# Buy Agent Commerce Guard

[Fictional checkout exercise](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) is free. For an existing Guard order, use the matching recovery route below. If the result is uncertain, stop and keep the original receipt private. A new purchase requires its own approval. The [$500 checkout pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/) is a separate service.

## Overview

Use official public metadata to preflight the offer, then guide an approval-gated
payment and verified package unlock. Never treat an unconfirmed wallet action,
HTTP response, comment, or deployment as proof of purchase.

## Secure checkout and recovery

Choose only one authorized route. The free public policy review needs no payment. The local toolkit is a one-machine commercial evaluation for 1 USDC on Base. The separate hosted evaluation also costs 1 USDC. Neither product includes the integration SDK.

- Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.
- For direct Guard orders use https://agent-commerce-guard.vercel.app/verify on the same device or restore the private receipt there. The QR opens checkout. Keep the receipt confidential. Before approving confirm Base chain 8453, the intended USDC token, recipient, amount, item and order. Older bare transfers require private assistance through the original purchase channel.
- For x402 set X-ACG-Recovery-Key to a new private random 32-byte value encoded as 64 lowercase hex characters on the authorized payment. Save it locally. Within 24 hours repeat the same method and input with X-ACG-Lookup and this key only, without any payment or signature headers. If the result is uncertain stop for reconciliation.
- An unsigned quote is informational. Stop if the quote is missing or the service is unavailable. Never switch payment routes automatically.
- Verify the downloaded archive before extraction with `shasum -a 256 agent-commerce-guard-0.1.6.tgz`. Expected SHA-256 is `731febde71a2850739a79f5e6974a1c1bcaa848f53d4e1807b39d227a7b22a66`. See the [release manifest](https://fxjim.github.io/agent-commerce-guard/release.json) and [private reporting instructions](https://github.com/fxjim/agent-commerce-guard/security/policy).
