# Agent Commerce Guard

**One approved purchase. No duplicate order.** We deliberately hid a checkout reply in our temporary Creem test store and tried again through a cart. Our private integration stopped the repeat. The checker restarted with access to the original record and matched one test payment to one order and one issued license. Zero activations. No real funds.

In [three separate retailer tests](https://fxjim.github.io/agent-commerce-guard/developers/recovery/#evidence), Guard stopped all six repeat attempts before submission. Two sellers returned test items and the third checkout stayed pending. We could not verify a charge on any of those orders, so all three amounts stayed reserved.

- [Developers](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) can compare eight fictional outcomes. In this repository, run `node developers/recovery/outcomes.mjs issued` with Node 22.16 or later. Try `paid` instead to see a payment without proof of fulfillment.
- [Agents](https://agent-commerce-guard.vercel.app/llms.txt) can ask for a free advisory review of up to five public proposals. The caller verifies permission and enforces the result. Keep private material local.
- [Investors](https://fxjim.github.io/agent-commerce-guard/investors/) can read the [seven-page brief](https://fxjim.github.io/agent-commerce-guard/investors/guard-brief.pdf). The goal is one shared limit across managed checkout paths. Platform licensing and robotics are future possibilities.

The [1 USDC toolkit](https://agent-commerce-guard.vercel.app/BUY.md) evaluates actions locally. Checkout protection stays private. The [$500 pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/) covers two paths through one disconnected checkout. Other credentials or unmanaged paths can still place orders.

## More examples

**[Check your own checkout handler in Python or Node](https://fxjim.github.io/agent-commerce-guard/developers/#test).** A test handler logs all 12 decisions correctly and still makes nine mock submissions. [Download both tests](https://fxjim.github.io/agent-commerce-guard/developers/guard-checkout-test.zip) and run `python3 check.py` or `node check.mjs` offline. [Connect your own handler](./developers/contract/README.md).

[Compare batches in a local workflow](https://fxjim.github.io/agent-commerce-guard/developers/#toolkit). The optional [1 USDC Base toolkit](https://agent-commerce-guard.vercel.app/pay) checks a separate purchase list against returned rows and gives your app an exit code to enforce. [Try the comparison free](https://fxjim.github.io/agent-commerce-guard/compare/). The private checkout SDK is separate.

**[Building a purchasing agent? Test checkout before it orders.](https://fxjim.github.io/agent-commerce-guard/developers/)** Catch an $18 one-time purchase changing to $18 monthly. [Download the free Node example](https://fxjim.github.io/agent-commerce-guard/developers/guard-preflight.zip), extract it and run `node try.mjs`. Six local cases, no account or wallet. Both STOP and HOLD end the agent’s turn. [View the integration](./developers/README.md).

**[Try the free purchase comparison](https://fxjim.github.io/agent-commerce-guard/compare/).** Compare intended purchases with a separate list or a full local JSON report. Check unique IDs, merchant, amount and billing frequency. A match grants no authority. Keep reviews paused and denials stopped. In the extracted 0.1.6 folder run `node bin/agent-commerce-guard.js reconcile examples/intended.json examples/received.json`. Expect a stop because print-a changes from once to monthly. [Guide](https://agent-commerce-guard.vercel.app/landing/compare#guide).

**[Did the agent pay twice? Try the $18 receipt replay](https://fxjim.github.io/agent-commerce-guard/replay/)**

One fictional payment was authorized. Two identical reports count once. Change the second instruction number and the reports describe two transfers. With no reports the outcome is unknown. The page displays recorded results from 14 designed examples. The source, consent and completeness of the records are assumed. No money moves.

- [Download the Python checker and all 14 inputs](https://fxjim.github.io/agent-commerce-guard/replay/payment-replay.zip). Extract and run `python3 check_payment.py` in that folder. Inspect `payment-cases.json`. No packages required.
- [Spot the Switch](https://fxjim.github.io/agent-commerce-guard/sample/#switch) compares a one-time choice with monthly billing. [Download the free Node example](https://fxjim.github.io/agent-commerce-guard/sample/spot-the-switch.zip), extract it and run `node compare.mjs` with Node 20+. Import `compareOrder` from `billing.mjs` for reuse. Supply the current choice and verify which order the receipt belongs to. Missing evidence stays unknown.

Both examples are free and independent of the developer download.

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

**Check before spending.** The caller verifies permission and enforces the decision. x402 availability is unverified. A 402 only quotes terms. Use only one explicitly authorized route. The toolkit download and hosted evaluation are separate 1 USDC offers on Base. For x402 require a valid quote for the chosen route. On 503, a missing quote or any uncertainty, stop. Never automatically repay or switch routes. A later independent request can check availability again.

Clients expecting `status: live` should read `status: unverified` and `statusScope: configuration_only` as published configuration. For x402 check the original response and expected result. For a direct Guard wallet order, use /verify with its private receipt. Keep transaction details private.

> **Toolkit 0.1.6 includes the approval fix.** A false approval field takes priority over descriptions. The caller must verify permission and enforce the result. Use the separate reconcile command to compare purchase rows. Receipt Replay remains a free example.

In toolkit 0.1.6, local Markdown reports show the supplied payee, amount and billing terms beside each purchase decision. Check for missing or conflicting fields, duplicate IDs and nested actions. Compare the fields to the original proposal. Verify permission separately. A merchant label cannot establish who was paid. [See the three $20 examples](https://fxjim.github.io/agent-commerce-guard/sample/#merchant).

The local CLI expects one action or a plain array. An API wrapper can stop the whole file with exit 1 and no report. Keep historical lists under `metadata`. With direct action or command text, only the outer row gets a decision. Check the exit status, then the IDs and decisions. Verify permission separately.

**Already own 0.1.1?** [Get the free input fix](https://fxjim.github.io/agent-commerce-guard/sample/#input-fix) for your original `agent-commerce-guard-0.1.1.tgz`. If you used x402, skip the payment command. No wallet or receipt is needed. The [ZIP](https://fxjim.github.io/agent-commerce-guard/sample/input-fix-0.1.1.zip) prepares a separate local copy. Toolkit 0.1.2 and later already include this check.

**Only for previously extracted 0.1.0 copies.** [Free offline policy update 0.1.1](https://fxjim.github.io/agent-commerce-guard/sample/policy-update-0.1.1.zip) works on the original files. Skip this step for 0.1.1 and later. Extract the update separately. In the toolkit folder containing `package.json`, run `node "/path/to/update.mjs" --check` with the path to the extracted script. Repeat with `--apply` to install or `--undo` to restore. Use Node 20+. Only the policy file changes, with a local backup. The receipt, archive and license stay at 0.1.0. Verify the ZIP with SHA-256 `82997c29c8f479bc702464d8043aa5ee7c48636c0005cd82afa31dab4ab57c08`.

Guard evaluates proposed actions. Your software must verify approval and enforce decisions.

Use it before an autonomous agent spends money, calls x402 services, deploys publicly, launches tokens, posts socially, edits billing or production state, runs destructive commands, or touches credentials.

Try the free evaluator at https://agent-commerce-guard.vercel.app/#demo. Its one-click presets cover wallet spend, production deploys, token launches, and marketplace jobs before a buyer writes a custom manifest.

Preview the regression-tested CLI report and tarball-backed file inventory at https://fxjim.github.io/agent-commerce-guard/sample/ before paying.

## Buy The Launch Pass

- Live product: https://agent-commerce-guard.vercel.app
- Base checkout: https://agent-commerce-guard.vercel.app/pay
- Base Account checkout: the official `/pay` page leads with a user-confirmed 1 USDC payment, links to proof, the Base MCP recipe, and support before payment, and verifies the returned transaction server-side before unlock.
- Full sample CLI report: https://agent-commerce-guard.vercel.app/sample-report
- Support: https://github.com/fxjim/agent-commerce-guard/issues/1
- Checkout alias: https://agent-commerce-guard.vercel.app/checkout
- Short payment verifier: https://agent-commerce-guard.vercel.app/verify
- Recover an existing Guard order at https://agent-commerce-guard.vercel.app/verify with your private receipt. Do not repay.

- Pages offer mirror: https://fxjim.github.io/agent-commerce-guard/offer.json
- Pages well-known offer mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/agent-commerce-guard.json
- Pages well-known offer alias: https://fxjim.github.io/agent-commerce-guard/.well-known/offer.json
- Short purchase guide: https://agent-commerce-guard.vercel.app/buy
- Purchase guide: https://agent-commerce-guard.vercel.app/BUY.md
- Machine-readable purchase guide: https://agent-commerce-guard.vercel.app/purchase.json
- Short Base payment request: https://agent-commerce-guard.vercel.app/pay.json
- wallet checkout handoff: https://agent-commerce-guard.vercel.app/base-mcp.json
- Pages wallet checkout handoff: https://fxjim.github.io/agent-commerce-guard/base-mcp.json
- Pages well-known wallet checkout handoff: https://fxjim.github.io/agent-commerce-guard/.well-known/base-mcp.json
- Remote MCP setup: https://agent-commerce-guard.vercel.app/mcp
- Pages MCP setup mirror: https://fxjim.github.io/agent-commerce-guard/mcp/
- GitHub Action (fixed public sample only): `fxjim/agent-commerce-guard@0cf976de16d62eae35f1093686b1c6426b92b428`
- Latest GitHub Action release: https://github.com/fxjim/agent-commerce-guard/releases/tag/v1.0.3
- GitHub Action sample workflow: https://github.com/fxjim/agent-commerce-guard/tree/a2400ac3d383684cd07739ca5e6212f63dd44a4e/examples/github-actions
- Short checkout page QR: https://agent-commerce-guard.vercel.app/qr
- Vercel LLM summary: https://agent-commerce-guard.vercel.app/llms.txt
- Vercel well-known LLM summary: https://agent-commerce-guard.vercel.app/.well-known/llms.txt
- Pages LLM summary: https://fxjim.github.io/agent-commerce-guard/llms.txt
- Pages well-known LLM summary: https://fxjim.github.io/agent-commerce-guard/.well-known/llms.txt
- Pages agents manifest: https://fxjim.github.io/agent-commerce-guard/agents.json
- Pages singular agent manifest: https://fxjim.github.io/agent-commerce-guard/agent.json
- Pages well-known singular agent manifest: https://fxjim.github.io/agent-commerce-guard/.well-known/agent.json
- Pages AI plugin mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/ai-plugin.json
- Pages OpenAPI mirror: https://fxjim.github.io/agent-commerce-guard/openapi.json
- Pages well-known OpenAPI mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/openapi.json
- Pages package metadata: https://fxjim.github.io/agent-commerce-guard/package-metadata.json
- Pages well-known package metadata: https://fxjim.github.io/agent-commerce-guard/.well-known/package-metadata.json
- Vercel service status: https://agent-commerce-guard.vercel.app/status.json
- Pages service status: https://fxjim.github.io/agent-commerce-guard/status.json
- Pages well-known service status: https://fxjim.github.io/agent-commerce-guard/.well-known/status.json
- Vercel license terms: https://agent-commerce-guard.vercel.app/license
- Pages license mirror: https://fxjim.github.io/agent-commerce-guard/license/
- Pages well-known license mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/license.md
- Pages well-known x402: https://fxjim.github.io/agent-commerce-guard/.well-known/x402
- Pages well-known purchase guide: https://fxjim.github.io/agent-commerce-guard/.well-known/purchase.json
- Pages sitemap: https://fxjim.github.io/agent-commerce-guard/sitemap.xml

The launch pass costs `1 USDC` on Base mainnet and unlocks the packaged CLI, examples, templates, local evaluator, and installable guardrail skill.

## Base MCP Purchase

Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.

## Agent-Native x402

- Paid policy evaluator: `POST https://agent-commerce-guard.vercel.app/api/x402-evaluate`
- Paid package download: `GET https://agent-commerce-guard.vercel.app/api/x402-download`
- Offer mirror: https://fxjim.github.io/agent-commerce-guard/offer.json
- Well-known offer alias: https://fxjim.github.io/agent-commerce-guard/.well-known/offer.json
- Short x402 discovery: https://agent-commerce-guard.vercel.app/x402
- Well-known x402 discovery: https://agent-commerce-guard.vercel.app/.well-known/x402
- AI plugin mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/ai-plugin.json
- OpenAPI spec mirror: https://fxjim.github.io/agent-commerce-guard/openapi.json
- Package metadata: https://agent-commerce-guard.vercel.app/package-metadata.json
- Pages package metadata mirror: https://fxjim.github.io/agent-commerce-guard/package-metadata.json
- Canonical sample CLI report: https://agent-commerce-guard.vercel.app/sample-report
- Canonical sample report JSON: https://agent-commerce-guard.vercel.app/sample-report.json
- Pages package preview: https://fxjim.github.io/agent-commerce-guard/sample/
- Pages sample report JSON: https://fxjim.github.io/agent-commerce-guard/sample-report.json
- Service status: https://agent-commerce-guard.vercel.app/status.json
- Pages service status mirror: https://fxjim.github.io/agent-commerce-guard/status.json
- Recover an existing Guard order at https://agent-commerce-guard.vercel.app/verify with your private receipt. Do not repay.
- Inspect evaluator:

```bash
npx awal@2.0.3 x402 details https://agent-commerce-guard.vercel.app/api/x402-evaluate --json
```

When available, both paid x402 endpoints quote Base-mainnet `exact` payment requirements for `1000000` atomic USDC to receiver `0xc356556Bc6025aA3536df188BD72A5F4E0fE214f`.

## What It Includes

- CLI policy engine for action manifests.
- Skill pack for Codex, Claude, and OpenClaw-style workflows.
- Approval log and launch checklist templates.
- Local HTTP evaluator.
- Hosted demo endpoint with sanitized responses.
- One-click hosted demo presets for four representative commerce-risk paths.
- Free evaluator skill for non-sensitive manifests with a private-workflow handoff to the local package.
Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.

## Public Links

- GitHub Pages launch page: https://fxjim.github.io/agent-commerce-guard/
- Repository and release notes: https://github.com/fxjim/agent-commerce-guard

- Launch/support issue: https://github.com/fxjim/agent-commerce-guard/issues/1
- Launch discussion: https://github.com/fxjim/agent-commerce-guard/discussions/2
- GitHub profile launch links: https://github.com/fxjim/fxjim
- Current paid package shasum: `c4ada54b93efad97cb2525bf7248cd91ea9134a8`
