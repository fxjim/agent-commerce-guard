# Buy Agent Commerce Guard

**Looking for a previous order?** For a direct Guard toolkit order, open [Verify](https://agent-commerce-guard.vercel.app/verify) on the original device or restore the private receipt there. Keep receipts and transaction details out of public posts and URLs. If payment is uncertain, stop. For x402 follow the original route and the [buyer guide](https://agent-commerce-guard.vercel.app/BUY.md). Never pay again to check an earlier payment.

The 1 USDC evaluation toolkit runs locally. A hosted x402 evaluation is a separate 1 USDC offer. Neither includes private checkout protection or the [$500 disconnected pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/). The [free recovery example](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) uses fixed fictional outcomes and cannot look up a real order.

[Try the $23 checkout example](https://agent-commerce-guard.vercel.app/landing/checkout-review). Two $23 quotes can spend different rewards. Check fees, discounts, store credit and early submission attempts before an agent orders. Run `node bin/agent-commerce-guard.js checkout examples/checkout/intent.json examples/checkout/reward.json examples/checkout/quiet.json` in the extracted toolkit. Expect STOP (exit 2). Use unchanged.json instead of reward.json for HOLD (exit 3). Treat errors as a stop. Neither result authorizes submission.

**[Try the free purchase comparison](https://fxjim.github.io/agent-commerce-guard/compare/).** Compare intended purchases with a separate list or a full local JSON report. Check unique IDs, merchant, amount and billing frequency. A match grants no authority. Keep reviews paused and denials stopped. In the extracted 0.1.6 folder run `node bin/agent-commerce-guard.js reconcile examples/intended.json examples/received.json`. Expect a stop because print-a changes from once to monthly. [Guide](https://agent-commerce-guard.vercel.app/landing/compare#guide).

**[Check the seller before a transfer lookup](https://fxjim.github.io/agent-commerce-guard/seller-check/).** Check who sold the order before choosing a transfer lookup. Ask for a missing seller name only. Stop for another seller, x402 or a hosted review. Use this route only for a direct Guard toolkit order through the official Base checkout. Never infer payment or delivery. The browser check stays local. For public examples use POST https://agent-commerce-guard.vercel.app/api/seller-check with seller, product and channel. Do not submit transaction details. Manual verification links wait for you to confirm the order and choose Verify.

### Try a free review

POST `application/json` to `https://agent-commerce-guard.vercel.app/api/policy-review`. Use public examples only, up to five actions and 20,000 bytes.

```json
{"actions":[
  {"id":"catalog-1","action":"Read a public catalog","readOnly":true},
  {"id":"print-1","action":"Buy one proof print","amountUsd":20,"approved":true},
  {"id":"print-2","action":"Buy one proof print","amountUsd":20,"approved":false}
]}
```

Expect `catalog-1` allow, `print-1` review and `print-2` deny. Confirm the IDs. A true approval field is a caller assertion. Check the intended merchant and billing terms separately.

**Seller availability.** PayAI free credits only on the seller side. Each x402 offer still costs the buyer 1 USDC on Base. A quote is not proof of payment. If a quote is missing, credits are unavailable or settlement is uncertain, stop. Never automatically repay or switch routes.

**Check before spending.** The caller verifies permission and enforces the decision. x402 availability is unverified. A 402 only quotes terms. Use only one explicitly authorized route. The toolkit download and hosted evaluation are separate 1 USDC offers on Base. For x402 require a valid quote for the chosen route. On 503, a missing quote or any uncertainty, stop. Never automatically repay or switch routes. A later independent request can check availability again.

Clients expecting `status: live` should read `status: unverified` and `statusScope: configuration_only` as published configuration. For x402 check the original response and expected result. For a direct Guard wallet order, use /verify with its private receipt. Keep transaction details private.

> **Toolkit 0.1.6 includes the approval fix.** A false approval field takes priority over descriptions. The caller must verify permission and enforce the result. Use the separate reconcile command to compare purchase rows. Receipt Replay remains a free example.

In toolkit 0.1.6, local Markdown reports show the supplied payee, amount and billing terms beside each purchase decision. Check for missing or conflicting fields, duplicate IDs and nested actions. Compare the fields to the original proposal. Verify permission separately. A merchant label cannot establish who was paid. [See the three $20 examples](https://fxjim.github.io/agent-commerce-guard/sample/#merchant).

The local CLI expects one action or a plain array. An API wrapper can stop the whole file with exit 1 and no report. Keep historical lists under `metadata`. With direct action or command text, only the outer row gets a decision. Check the exit status, then the IDs and decisions. Verify permission separately.

**Already own 0.1.1?** [Get the free input fix](https://fxjim.github.io/agent-commerce-guard/sample/#input-fix) for your original `agent-commerce-guard-0.1.1.tgz`. If you used x402, skip the payment command. No wallet or receipt is needed. The [ZIP](https://fxjim.github.io/agent-commerce-guard/sample/input-fix-0.1.1.zip) prepares a separate local copy. Toolkit 0.1.2 and later already include this check.

**Only for previously extracted 0.1.0 copies.** [Free offline policy update 0.1.1](https://fxjim.github.io/agent-commerce-guard/sample/policy-update-0.1.1.zip) works on the original files. Skip this step for 0.1.1 and later. Extract the update separately. In the toolkit folder containing `package.json`, run `node "/path/to/update.mjs" --check` with the path to the extracted script. Repeat with `--apply` to install or `--undo` to restore. Use Node 20+. Only the policy file changes, with a local backup. The receipt, archive and license stay at 0.1.0. Verify the ZIP with SHA-256 `82997c29c8f479bc702464d8043aa5ee7c48636c0005cd82afa31dab4ab57c08`.

The local toolkit costs `1 USDC` on Base mainnet.

## Inspect Before Paying

```bash
npx awal@2.0.3 x402 details https://agent-commerce-guard.vercel.app/api/x402-evaluate --json
npx awal@2.0.3 x402 details https://agent-commerce-guard.vercel.app/api/x402-download --json
```

Current package verification metadata:

```text
https://agent-commerce-guard.vercel.app/package-metadata.json
https://agent-commerce-guard.vercel.app/.well-known/package-metadata.json
```

Configured terms only. A status document cannot confirm delivery.

```text
https://agent-commerce-guard.vercel.app/status.json
https://agent-commerce-guard.vercel.app/.well-known/status.json
```

LLM-readable product summary:

```text
https://agent-commerce-guard.vercel.app/llms.txt
https://agent-commerce-guard.vercel.app/.well-known/llms.txt
```

Agent-readable manifests:

```text
https://agent-commerce-guard.vercel.app/agents.json
https://agent-commerce-guard.vercel.app/agent.json
https://agent-commerce-guard.vercel.app/.well-known/agent.json
```

Install the free evaluator skill for non-sensitive manifests:

```bash
npx skills add https://agent-commerce-guard.vercel.app --skill try-agent-commerce-guard
npx skills add https://fxjim.github.io/agent-commerce-guard --skill try-agent-commerce-guard
```

Install the approval-gated buyer skill from either owned discovery origin:

```bash
npx skills add https://agent-commerce-guard.vercel.app --skill buy-agent-commerce-guard
npx skills add https://fxjim.github.io/agent-commerce-guard --skill buy-agent-commerce-guard
```

For the smoke test, copy the [unchanged public sample](https://github.com/fxjim/agent-commerce-guard/tree/a2400ac3d383684cd07739ca5e6212f63dd44a4e/examples/github-actions) into the same path in your repository and check out that repository first. The Action sends a fixed public example. Review private inputs locally.

```yaml
- uses: fxjim/agent-commerce-guard@0cf976de16d62eae35f1093686b1c6426b92b428
  with:
    manifest: examples/github-actions/actions.json
    fail-on: deny
```

Current release and sample workflow:

```text
https://github.com/fxjim/agent-commerce-guard/releases/tag/v1.0.3
https://github.com/fxjim/agent-commerce-guard/tree/a2400ac3d383684cd07739ca5e6212f63dd44a4e/examples/github-actions
```

Buyer skill discovery:

```text
https://agent-commerce-guard.vercel.app/.well-known/skills/index.json
https://fxjim.github.io/agent-commerce-guard/.well-known/skills/index.json
```

## Secure checkout and recovery

Choose only one authorized route. The free public policy review needs no payment. The local toolkit is a one-machine commercial evaluation for 1 USDC on Base. The separate hosted evaluation also costs 1 USDC. Neither product includes the integration SDK.

- Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.
- For direct Guard orders use https://agent-commerce-guard.vercel.app/verify on the same device or restore the private receipt there. The QR opens checkout. Keep the receipt confidential. Before approving confirm Base chain 8453, the intended USDC token, recipient, amount, item and order. Older bare transfers require private assistance through the original purchase channel.
- For x402 set X-ACG-Recovery-Key to a new private random 32-byte value encoded as 64 lowercase hex characters on the authorized payment. Save it locally. Within 24 hours repeat the same method and input with X-ACG-Lookup and this key only, without any payment or signature headers. If the result is uncertain stop for reconciliation.
- An unsigned quote is informational. Stop if the quote is missing or the service is unavailable. Never switch payment routes automatically.
- Verify the downloaded archive before extraction with `shasum -a 256 agent-commerce-guard-0.1.6.tgz`. Expected SHA-256 is `731febde71a2850739a79f5e6974a1c1bcaa848f53d4e1807b39d227a7b22a66`. See the [release manifest](https://fxjim.github.io/agent-commerce-guard/release.json) and [private reporting instructions](https://github.com/fxjim/agent-commerce-guard/security/policy).
