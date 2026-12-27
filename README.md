# Agent Commerce Guard

**[Download the free agent test kit (ZIP)](https://fxjim.github.io/agent-commerce-guard/developers/agent-checkout-test.zip).** Unzip and run `node kit/demo.cjs` with Node.js 22.16+ on macOS or Linux. Expect **GAP (exit 1)** for two submissions and one charge. Use `kit/EXPORT.md` for a closed fictional export or [set up the read-only MCP tool](./skills/inspect-checkout-evidence/SKILL.md). The host verifies the result. No live checkout or payment.

**[Checkout idempotency test for AI agents](https://fxjim.github.io/agent-commerce-guard/developers/checkout-idempotency/)** · Did a payment retry after a timeout cause a duplicate charge or order? Check a fictional log from your own disconnected mock. Track one approval across a new cart and compare posted charges against a shared budget.

**Use recorded events.** Pipe events directly from your disconnected mock and its independent payment and order ledgers. Never reconstruct a run from prose or copy the sample as evidence.

**Count submissions automatically.** With Node 22.16+ in this repository, inspect [the two-path example](./developers/checkout-idempotency/two-path.cjs) and [the local checker](./developers/checkout-idempotency/checkout-retry.cjs). Try either command from the repo root. Both hide the first reply to a fictional $6 purchase.

```sh
node developers/checkout-idempotency/two-path.cjs lookup
node developers/checkout-idempotency/two-path.cjs absorbed
```

The lookup passes (exit 0). The second example flags a repeat (exit 1) even though the mock recorded just one charge and one order. Try `missing` or `conflict` for an inconclusive result (exit 2). [Plug in your own disconnected checkout](https://fxjim.github.io/agent-commerce-guard/developers/checkout-idempotency/#adapter) without editing the checker. A pass covers only the routes and records you connect.

**Already have a mock log?** With Node 22.16+ in this repository, inspect [the single file](./developers/checkout-idempotency/checkout-retry.cjs), then run the example below. Expect `gap` and exit 1 for two $6 charges on a $10 limit. Replace the example with [your own mock events](https://fxjim.github.io/agent-commerce-guard/developers/checkout-idempotency/#input). A complete pass exits 0. Unknown or conflicting evidence exits 2. No dependencies, network calls or authority to place orders.

```sh
cd developers/checkout-idempotency
node checkout-retry.cjs --example | node checkout-retry.cjs
```

**One approved purchase. No duplicate order.** We deliberately hid a checkout reply in our temporary Creem test store and tried again through a cart. Our private integration stopped the repeat. The checker restarted with access to the original record and matched one test payment to one order and one issued license. Zero activations. No real funds.

In [three separate retailer tests](https://fxjim.github.io/agent-commerce-guard/developers/recovery/#evidence), Guard stopped all six repeat attempts before submission. Two sellers returned test items and the third checkout stayed pending. We could not verify a charge on any of those orders, so all three amounts stayed reserved.

- [Developers](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) can compare eight fictional outcomes. In this repository, run `node developers/recovery/outcomes.mjs issued` with Node 22.16 or later. Try `paid` instead to see a payment without proof of fulfillment.
- [Agents](https://agent-commerce-guard.vercel.app/llms.txt) can ask for a free advisory review of up to five public proposals. The caller verifies permission and enforces the result. Keep private material local.
- [Investors](https://fxjim.github.io/agent-commerce-guard/investors/) can read the [seven-page brief](https://fxjim.github.io/agent-commerce-guard/investors/guard-brief.pdf). The goal is one shared limit across managed checkout paths. Platform licensing and robotics are future possibilities.

The [1 USDC toolkit](https://agent-commerce-guard.vercel.app/BUY.md) evaluates actions locally. Checkout protection stays private. The [$500 pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/) covers two paths through one disconnected checkout. Other credentials or unmanaged paths can still place orders.

## More examples

**[Same $18. Different deal.](https://fxjim.github.io/agent-commerce-guard/developers/terms/)** A 30-day return window falls to 21 at handoff. Try a buyer minimum of 21, then 22. Inspect the reason, save a fictional result in your browser or download the free Node exercise. The standalone simulation cannot authorize or place orders.

**[Can a retry buy the same item twice?](https://fxjim.github.io/agent-commerce-guard/developers/retry/)** Run 13 mock checkout tests in your browser. Compare a lost reply, a second checkout path and a genuine repeat purchase. [Download the free Node kit](https://fxjim.github.io/agent-commerce-guard/developers/checkout-retry-test.zip), extract it and run `node compare.mjs` with Node 22.16+. No wallet, dependencies or live orders.

**[Can two agents spend $12 from one $10 budget?](https://fxjim.github.io/agent-commerce-guard/developers/pilot/)** See a mock seller log and the $500 fixed-price pilot for one disconnected checkout. You keep the regression test.

[Try the $23 checkout example](https://agent-commerce-guard.vercel.app/landing/checkout-review). Two $23 quotes can spend different rewards. Check fees, discounts, store credit and early submission attempts before an agent orders. Run `node bin/agent-commerce-guard.js checkout examples/checkout/intent.json examples/checkout/reward.json examples/checkout/quiet.json` in the extracted toolkit. Expect STOP (exit 2). Use unchanged.json instead of reward.json for HOLD (exit 3). Treat errors as a stop. Neither result authorizes submission.

**[Check your own checkout handler in Python or Node](https://fxjim.github.io/agent-commerce-guard/developers/#test).** A test handler logs all 12 decisions correctly and still makes nine mock submissions. [Download both tests](https://fxjim.github.io/agent-commerce-guard/developers/guard-checkout-test.zip) and run `python3 check.py` or `node check.mjs` offline. [Connect your own handler](./developers/contract/README.md).

[Compare batches in a local workflow](https://fxjim.github.io/agent-commerce-guard/developers/#toolkit). The optional [1 USDC Base toolkit](https://agent-commerce-guard.vercel.app/pay) checks a separate purchase list against returned rows and gives your app an exit code to enforce. [Try the comparison free](https://fxjim.github.io/agent-commerce-guard/compare/). The private checkout SDK is separate.

**[Building a purchasing agent? Test checkout before it orders.](https://fxjim.github.io/agent-commerce-guard/developers/)** Catch an $18 one-time purchase changing to $18 monthly. [Download the free Node example](https://fxjim.github.io/agent-commerce-guard/developers/guard-preflight.zip), extract it and run `node try.mjs`. Six local cases, no account or wallet. Both STOP and HOLD end the agent’s turn. [View the integration](./developers/README.md).

[Compare two purchase lists for free](https://fxjim.github.io/agent-commerce-guard/compare/) · Same $20, changed merchant or monthly billing. [Run the toolkit example](#compare-intended-purchases-with-received-rows).

**[Check the seller before a transfer lookup](https://fxjim.github.io/agent-commerce-guard/seller-check/).** Check who sold the order before choosing a transfer lookup. Ask for a missing seller name only. Stop for another seller, x402 or a hosted review. Use this route only for a direct Guard toolkit order through the official Base checkout. Never infer payment or delivery. The browser check stays local. For public examples use POST https://agent-commerce-guard.vercel.app/api/seller-check with seller, product and channel. Do not submit transaction details. Manual verification links wait for you to confirm the order and choose Verify.

**[Did the agent pay twice? Try the $18 receipt replay](https://fxjim.github.io/agent-commerce-guard/replay/)**

One fictional payment was authorized. Two identical reports count once. Change the second instruction number and the reports describe two transfers. With no reports the outcome is unknown. The page displays recorded results from 14 designed examples. The source, consent and completeness of the records are assumed. No money moves.

- [Download the Python checker and all 14 inputs](https://fxjim.github.io/agent-commerce-guard/replay/payment-replay.zip). Extract and run `python3 check_payment.py` in that folder. Inspect `payment-cases.json`. No packages required.
- [Spot the Switch](https://fxjim.github.io/agent-commerce-guard/sample/#switch) compares a one-time choice with monthly billing. [Download the free Node example](https://fxjim.github.io/agent-commerce-guard/sample/spot-the-switch.zip), extract it and run `node compare.mjs` with Node 20+. Import `compareOrder` from `billing.mjs` for reuse. Supply the current choice and verify which order the receipt belongs to. Missing evidence stays unknown.

Both examples are free and independent of the developer download.

### Free purchase approval review for AI agents

Find the [API catalog](https://agent-commerce-guard.vercel.app/.well-known/api-catalog) or use the [OpenAPI example](https://agent-commerce-guard.vercel.app/openapi.json) for `POST /api/policy-review`. This example needs no wallet or sign-in.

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

**Already own 0.1.1?** [Get the free input fix](https://fxjim.github.io/agent-commerce-guard/sample/#input-fix) for your original `agent-commerce-guard-0.1.1.tgz`. If you used x402, skip the payment command. No wallet or receipt is needed. The [ZIP](https://fxjim.github.io/agent-commerce-guard/sample/input-fix-0.1.1.zip) prepares a separate local copy. Toolkit 0.1.2 and later already include this check.

**Only for previously extracted 0.1.0 copies.** [Free offline policy update 0.1.1](https://fxjim.github.io/agent-commerce-guard/sample/policy-update-0.1.1.zip) works on the original files. Skip this step for 0.1.1 and later. Extract the update separately. In the toolkit folder containing `package.json`, run `node "/path/to/update.mjs" --check` with the path to the extracted script. Repeat with `--apply` to install or `--undo` to restore. Use Node 20+. Only the policy file changes, with a local backup. The receipt, archive and license stay at 0.1.0. Verify the ZIP with SHA-256 `82997c29c8f479bc702464d8043aa5ee7c48636c0005cd82afa31dab4ab57c08`.

Check a proposed AI action before your workflow runs it. Guard returns **allow**, **review** or **deny**. Your software must enforce that result and verify permission.

In the [free hosted demo](https://agent-commerce-guard.vercel.app/#demo), choose **Production deploy** and **Evaluate**. Use fictional data only. The example says the release is approved. Guard still returns **review**. Your team must check who authorized the release before it proceeds.

[Compare a purchase in your browser](https://fxjim.github.io/agent-commerce-guard/check/) with terms you enter yourself. Check the merchant’s own order history if a receipt is missing.

[![Free fictional purchase comparison. The first $20 total matches, but the order renews monthly.](https://fxjim.github.io/agent-commerce-guard/check/preview.png)](https://fxjim.github.io/agent-commerce-guard/check/)

[![GitHub Action smoke](https://github.com/fxjim/agent-commerce-guard/actions/workflows/action-smoke.yml/badge.svg)](https://github.com/fxjim/agent-commerce-guard/actions/workflows/action-smoke.yml)
[![Agent Skills installs](https://www.skills.sh/b/fxjim/agent-commerce-guard)](https://www.skills.sh/fxjim/agent-commerce-guard/buy-agent-commerce-guard)

[Try the free evaluator](https://agent-commerce-guard.vercel.app/#demo) |
[Preview the local toolkit](https://fxjim.github.io/agent-commerce-guard/sample/#package) |
[Add the GitHub Action](#github-action) |
[Buy the private package for 1 USDC](https://agent-commerce-guard.vercel.app/pay) |
[Get support](https://github.com/fxjim/agent-commerce-guard/issues/1)

The hosted demo sends your examples to a server.
The 1 USDC download includes the local tools below. The separate paid x402
API evaluates submitted actions. Neither route monitors orders or blocks checkout.

| | Free hosted preflight | Private local package |
| --- | --- | --- |
| Best for | Public CI action manifests | Private or sensitive agent workflows |
| Execution | Hosted evaluator, up to 5 actions / 20 KB | Local commands, HTTP evaluator, policy engine, skill and templates |
| Price | Free | 1 USDC on Base |

The checkout links to the full sample report, wallet checkout handoff, and
support before payment, then verifies the Base USDC transaction server-side.
Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.

The public package proof shows the exact CLI report format and file inventory
before payment. Regression tests compare the samples to the released 0.1.6
evaluator and the current engine and verify each advertised file against the paid tarball:

- https://agent-commerce-guard.vercel.app/sample-report
- https://agent-commerce-guard.vercel.app/sample-report.json
- https://fxjim.github.io/agent-commerce-guard/sample/

## Financial approval and migration

For the hosted evaluator or toolkit 0.1.6, supply the boolean `approved: true` only after confirming the exact action, target and terms. For spending, an omitted value, a refusal, quoted text and a sentence like “previous order approved” all lack a positive decision. A true field is a caller assertion. The operator must verify the evidence. Explicit false also takes priority over text for nonfinancial work. A real denial and a missing decision are different facts. Retain their source records.

Keep actual commitments in top-level `amountUsd` and `budgetUsd`. Either positive value declares financial exposure even in a mixed task. Keep past figures in a separate `reference` object, which is context only. It cannot approve or offset an actual cost. Financial action words can also trigger review. Never move a real expense into history.

```json
[
  {"id":"past","action":"Inspect last quarter’s budget.","readOnly":true,"approved":false,"reference":{"budgetUsd":50}},
  {"id":"new","action":"Buy strings.","amountUsd":20,"approved":false,"description":"Previous order approved."}
]
```

The first is read-only history. The second requires denial. Check your manifests before relying on the result. A newly denied step can stop a workflow that previously continued on review. Use `fail-on: review` to pause on either review or deny. Keep private information off hosted routes.

## First offline report

Unpack `agent-commerce-guard-0.1.6.tgz` in a fresh folder. Open a terminal
in the extracted `package` folder containing `bin` and `examples`.
With Node.js 24 LTS, run this sample offline without installing dependencies.

```sh
node bin/agent-commerce-guard.js evaluate examples/actions.json --format md
```

Expect `Summary: 2 allow, 0 review, 2 deny.` [Compare the sample report](./sample-report.md).
This command only prints a report. It exits successfully even with two denials.
Your workflow must verify approval and enforce the decisions. The separate
x402 handlers need additional packages.

### Compare intended purchases with received rows

[Try the free two-row comparison](https://agent-commerce-guard.vercel.app/landing/compare) in your browser. Toolkit 0.1.6 adds the same check as a separate offline command. From the extracted folder, with Node.js 24 LTS, run these fictional examples individually.

```sh
node bin/agent-commerce-guard.js reconcile examples/intended.json examples/received.json
node bin/agent-commerce-guard.js reconcile examples/intended.json examples/reordered.json
node bin/agent-commerce-guard.js evaluate examples/received.json --format json > example-report.json
node bin/agent-commerce-guard.js reconcile examples/intended.json example-report.json
```

The first comparison stops on print-a changing from $20 once to $20 monthly. Reversing the original rows alone gives `terms-only`. The last command checks the two policy decisions as well as the changed terms. Use a fresh filename and only use a complete report from a successful evaluation.

Keep the original list separately. Supply a nonempty JSON array on each side, or the complete local JSON report on the right. Use a distinct string `id` (avoid the fallback `action-1`), `action` text, `payee` or `merchant` or `recipient`, numeric `amountUsd` in dollars with at most two decimal places and `frequency` such as `once` or `monthly`. Only USD is supported. For an explicit dollar price, use `amountUsd` or `amount` with `currency` set to `USD`. A budget alone cannot supply a price. Match labels literally. An omitted approval is no evidence of permission. Use a different ID for each purchase. Additional supplied terms such as quantity, account, budget and the caller's boolean `approved` must agree. Missing or conflicting labels, unsupported fields and nested actions stop the comparison. Keep the original evidence when preparing these lists. Never drop a material term just to get a match.

Exit 1 means no usable comparison. Exit 2 means stop or pause for review. Check `issues`, `decisions` and `status`. A denial always stops, even if `matched` is true. Exit 0 means only that the supplied terms match without a reported hold. A plain list has no policy result. Verify the source records, current permission, account and final action separately. No match proves payment, delivery or permission. Your workflow must enforce the stop.

### Which purchase did Guard assess?

In 0.1.6 the local Markdown report shows supplied purchase fields beside each decision. Try these fictional rows in `prints.json`. The first two have the same price and different merchants. The third omits the payee.

```json
[
  {"id":"print-a","action":"Buy a proof print","payee":"Quartz Press","amountUsd":20,"frequency":"once","approved":true},
  {"id":"print-b","action":"Buy a proof print","merchant":"Cobalt Print","amountUsd":20,"frequency":"monthly","approved":true},
  {"id":"print-c","action":"Buy a proof print","amountUsd":20,"frequency":"once","approved":true}
]
```

```sh
node bin/agent-commerce-guard.js evaluate prints.json --format md
```

All three require review. Compare the reported fields to the original proposal by unique ID. A reused ID, missing value, blank label or conflict needs resolution. Keep review paused and denials stopped. Guard displays what the caller supplied. Verify the intended merchant, effective permission and any merchant receipt separately.

Use top-level `payee`, `merchant` or `recipient` text. The report shows each supplied label. It does not infer a merchant from `target`, descriptions or nested records. Use `amountUsd` for a USD amount and `frequency` for terms such as `once` or `monthly`. A budget is a limit. Give every intended purchase its own row. Nested items under a direct action get no separate decision.

For automation and earlier versions, use `--format json`. Check exit status, then match each original ID to exactly one result in any order. Inspect the corresponding `action` fields, including payee, amount, billing and approval. The Markdown columns can change when purchase fields are present. JSON decisions are unchanged.

### Check your file before relying on the report

The local CLI expects one action or a plain array. Try this fictional input in a fresh file named `draft.json` in the package folder.

```json
{"actions":[{"id":"draft","action":"Draft a note"}]}
```

Run `node bin/agent-commerce-guard.js evaluate draft.json --format json`. In 0.1.6 the CLI reports an API wrapper on stderr, exits 1 and prints no report. Replace the file contents with the plain array below and rerun the same command. Expect exit 0 and one `allow` for `draft`.

```json
[{"id":"draft","action":"Draft a note"}]
```

A single wrapped item stops the whole batch. Fix the indicated row and rerun the full file. Check API options separately. A metadata-only `actions` list can trigger the same error. Put history under `metadata` and state the real action explicitly. With nonblank `action` or `command` text, only that outer row gets a decision. List each proposed action separately.

In 0.1.0 and 0.1.1, a wrapper can get its own result. Use plain local inputs in every version. Check the exit status before parsing, then verify the result count, IDs and decisions. An echoed request does not prove that permission, target, audience or cost matched. Your workflow must check those facts.

## Install The Free Evaluator Skill

Install a non-executing preflight workflow for public, non-sensitive action
manifests:

```bash
npx skills add https://github.com/fxjim/agent-commerce-guard --skill try-agent-commerce-guard
```

The skill instructs the agent to send only non-sensitive examples to the free endpoint (up to five actions and 20 KB) and to keep private work local.

## GitHub Copilot Plugin

Install the policy-only review plugin directly from GitHub:

```bash
copilot plugin install fxjim/agent-commerce-guard:plugins/agent-commerce-guard
```

The plugin's skill uses `/api/policy-review`, returns only decisions and
required evidence, and includes no checkout or payment links. Its immutable
`1.0.0` source is tagged
[`copilot-plugin-v1.0.0`](https://github.com/fxjim/agent-commerce-guard/tree/copilot-plugin-v1.0.0/plugins/agent-commerce-guard).
The
[official Awesome Copilot review](https://github.com/github/awesome-copilot/issues/2413)
is ready for review after passing its automated quality gates.

## Remote MCP Server

Connect an MCP client to the public, stateless Streamable HTTP endpoint:

```text
https://agent-commerce-guard.vercel.app/api/mcp
```

Codex:

```bash
codex mcp add agent-commerce-guard --url https://agent-commerce-guard.vercel.app/api/mcp
```

Claude Code:

```bash
claude mcp add --transport http agent-commerce-guard https://agent-commerce-guard.vercel.app/api/mcp
```

VS Code `mcp.json`:

```json
{
  "servers": {
    "agent-commerce-guard": {
      "type": "http",
      "url": "https://agent-commerce-guard.vercel.app/api/mcp"
    }
  }
}
```

Setup and verification: [Vercel guide](https://agent-commerce-guard.vercel.app/mcp)
or [GitHub Pages mirror](https://fxjim.github.io/agent-commerce-guard/mcp/).

The server exposes one read-only, non-destructive tool,
`review_agent_commerce_actions`. It accepts up to five non-sensitive public
actions and 20 KB, returns decisions and required evidence, and does not
execute, pay, sign, deploy, post, or include purchase instructions in tool
output. MCP `1.2.1` also exposes one public JSON resource,
`https://agent-commerce-guard.vercel.app/offer.json`, so clients can discover
the exact 1 USDC Base offer without mixing purchase data into policy-tool
results. Server initialization points clients to that resource, requires
explicit approval before payment, and requires the private receipt for direct orders. The `review-before-purchase` prompt joins policy review, offer
inspection, explicit approval, and receipt verification without initiating a
payment. Registry metadata is available in [`server.json`](./server.json).
The official Registry lists
[`io.github.fxjim/agent-commerce-guard`](https://registry.modelcontextprotocol.io/?search=agent-commerce-guard)
as an active remote server.

## Install The Buyer Skill

Install the free public buyer workflow for Codex, Claude Code, Cursor, and other
Agent Skills-compatible assistants:

```bash
npx skills add https://github.com/fxjim/agent-commerce-guard --skill buy-agent-commerce-guard
```

The same skill is also available from the canonical product domain:

```bash
npx skills add https://agent-commerce-guard.vercel.app --skill buy-agent-commerce-guard
```

The skill preflights the public offer and requires explicit approval before any
Base Account, x402 or browser wallet through the order page. Its source is available at
[`skills/buy-agent-commerce-guard/SKILL.md`](./skills/buy-agent-commerce-guard/SKILL.md).
Its indexed directory page is available on
[skills.sh](https://www.skills.sh/fxjim/agent-commerce-guard/buy-agent-commerce-guard).
The paid product package remains available only after a verified `1 USDC`
payment.

## GitHub Action

Run the fixed public smoke test with `fxjim/agent-commerce-guard@0cf976de16d62eae35f1093686b1c6426b92b428` and `manifest: examples/github-actions/actions.json`. Only the exact [public sample](examples/github-actions/actions.json) can be sent. Use the local CLI for your own files. See the [pinned workflow example](examples/github-actions/workflow.yml).

## Launch Pass


The launch pass is available for `1 USDC` on Base.

- Product page: https://agent-commerce-guard.vercel.app
- GitHub Pages launch page: https://fxjim.github.io/agent-commerce-guard/

- Short Base checkout: https://agent-commerce-guard.vercel.app/pay
Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.
- Checkout alias: https://agent-commerce-guard.vercel.app/checkout
- Short payment verifier: https://agent-commerce-guard.vercel.app/verify
- Recover an existing Guard order at https://agent-commerce-guard.vercel.app/verify with your private receipt. Do not repay.
- Policy-only review API: https://agent-commerce-guard.vercel.app/api/policy-review
- Agent x402 download: https://agent-commerce-guard.vercel.app/api/x402-download
- Agent x402 evaluation API: https://agent-commerce-guard.vercel.app/api/x402-evaluate
- Agent-readable offer: https://agent-commerce-guard.vercel.app/offer.json
- Well-known offer: https://agent-commerce-guard.vercel.app/.well-known/agent-commerce-guard.json
- Well-known offer alias: https://agent-commerce-guard.vercel.app/.well-known/offer.json
- GitHub Pages offer mirror: https://fxjim.github.io/agent-commerce-guard/offer.json
- GitHub Pages well-known offer mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/agent-commerce-guard.json
- GitHub Pages well-known offer alias: https://fxjim.github.io/agent-commerce-guard/.well-known/offer.json
- Short x402 discovery: https://agent-commerce-guard.vercel.app/x402
- Well-known x402 discovery: https://agent-commerce-guard.vercel.app/.well-known/x402
- Package metadata: https://agent-commerce-guard.vercel.app/package-metadata.json
- Sample CLI report: https://agent-commerce-guard.vercel.app/sample-report
- Machine-readable sample report: https://agent-commerce-guard.vercel.app/sample-report.json
- GitHub Pages package preview: https://fxjim.github.io/agent-commerce-guard/sample/
- Well-known package metadata: https://agent-commerce-guard.vercel.app/.well-known/package-metadata.json
- Service status: https://agent-commerce-guard.vercel.app/status.json
- Well-known service status: https://agent-commerce-guard.vercel.app/.well-known/status.json
- License terms: https://agent-commerce-guard.vercel.app/license
- Well-known license terms: https://agent-commerce-guard.vercel.app/.well-known/license.md
- GitHub Pages license mirror: https://fxjim.github.io/agent-commerce-guard/license/
- GitHub Pages well-known license mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/license.md
- Agents manifest: https://agent-commerce-guard.vercel.app/agents.json
- Singular agent manifest alias: https://agent-commerce-guard.vercel.app/agent.json
- Well-known singular agent manifest alias: https://agent-commerce-guard.vercel.app/.well-known/agent.json
- Coding-agent quickstart: https://agent-commerce-guard.vercel.app/AGENTS.md
- Short purchase guide: https://agent-commerce-guard.vercel.app/buy
- Purchase guide: https://agent-commerce-guard.vercel.app/BUY.md
- Machine-readable purchase guide: https://agent-commerce-guard.vercel.app/purchase.json
- Short Base USDC payment request: https://agent-commerce-guard.vercel.app/pay.json
- Well-known short payment request: https://agent-commerce-guard.vercel.app/.well-known/pay.json
- wallet checkout handoff: https://agent-commerce-guard.vercel.app/base-mcp.json
- Well-known wallet checkout handoff: https://agent-commerce-guard.vercel.app/.well-known/base-mcp.json
- GitHub Pages wallet checkout handoff: https://fxjim.github.io/agent-commerce-guard/base-mcp.json
- GitHub Pages well-known wallet checkout handoff: https://fxjim.github.io/agent-commerce-guard/.well-known/base-mcp.json
- Public free evaluator skill: https://github.com/fxjim/agent-commerce-guard/tree/main/skills/try-agent-commerce-guard
- Public buyer skill: https://github.com/fxjim/agent-commerce-guard/tree/main/skills/buy-agent-commerce-guard
- Canonical buyer-skill index: https://agent-commerce-guard.vercel.app/.well-known/skills/index.json
- GitHub Pages buyer-skill index: https://fxjim.github.io/agent-commerce-guard/.well-known/skills/index.json
- Canonical Base USDC payment request: https://agent-commerce-guard.vercel.app/payment-request.json
- Well-known payment request: https://agent-commerce-guard.vercel.app/.well-known/payment-request.json
- Short checkout page QR: https://agent-commerce-guard.vercel.app/qr
- Canonical checkout page QR: https://agent-commerce-guard.vercel.app/payment-request.svg
- Well-known checkout page QR: https://agent-commerce-guard.vercel.app/.well-known/payment-request.svg
- Mirrored GitHub purchase guide: ./BUY.md
- Mirrored GitHub pay page: ./pay/
- Mirrored GitHub purchase JSON: ./purchase.json
- Mirrored GitHub short payment request JSON: ./pay.json
- Mirrored GitHub payment request JSON: ./payment-request.json
- Mirrored GitHub well-known short payment request JSON: ./.well-known/pay.json
- Mirrored GitHub payment QR SVG: ./payment-request.svg
- Mirrored GitHub service status JSON: ./status.json
- Mirrored GitHub well-known service status JSON: ./.well-known/status.json
- Mirrored GitHub license page: ./license/
- Mirrored GitHub well-known license terms: ./.well-known/license.md
- AI plugin manifest: https://agent-commerce-guard.vercel.app/.well-known/ai-plugin.json
- GitHub Pages AI plugin mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/ai-plugin.json
- OpenAPI spec: https://agent-commerce-guard.vercel.app/openapi.json
- Well-known OpenAPI spec: https://agent-commerce-guard.vercel.app/.well-known/openapi.json
- GitHub Pages OpenAPI mirror: https://fxjim.github.io/agent-commerce-guard/openapi.json
- GitHub Pages well-known OpenAPI mirror: https://fxjim.github.io/agent-commerce-guard/.well-known/openapi.json
- LLM-readable summary: https://agent-commerce-guard.vercel.app/llms.txt
- Well-known LLM summary: https://agent-commerce-guard.vercel.app/.well-known/llms.txt
- GitHub Pages LLM summary: https://fxjim.github.io/agent-commerce-guard/llms.txt
- GitHub Pages agents manifest: https://fxjim.github.io/agent-commerce-guard/agents.json
- GitHub Pages singular agent manifest: https://fxjim.github.io/agent-commerce-guard/agent.json
- GitHub Pages package metadata: https://fxjim.github.io/agent-commerce-guard/package-metadata.json
- GitHub Pages well-known package metadata: https://fxjim.github.io/agent-commerce-guard/.well-known/package-metadata.json
- GitHub Pages service status: https://fxjim.github.io/agent-commerce-guard/status.json
- GitHub Pages well-known service status: https://fxjim.github.io/agent-commerce-guard/.well-known/status.json
- GitHub Pages well-known x402: https://fxjim.github.io/agent-commerce-guard/.well-known/x402
- GitHub Pages well-known agents manifest: https://fxjim.github.io/agent-commerce-guard/.well-known/agents.json
- GitHub Pages well-known singular agent manifest: https://fxjim.github.io/agent-commerce-guard/.well-known/agent.json
- GitHub Pages well-known purchase guide: https://fxjim.github.io/agent-commerce-guard/.well-known/purchase.json
- GitHub Pages sitemap: https://fxjim.github.io/agent-commerce-guard/sitemap.xml
- Social preview image: https://fxjim.github.io/agent-commerce-guard/check/preview.png
- Robots/sitemap discovery: https://agent-commerce-guard.vercel.app/robots.txt
- Hosted demo: https://agent-commerce-guard.vercel.app/api/demo-evaluate
- Free GitHub Action: ./action.yml
- Pinned launch/support issue: https://github.com/fxjim/agent-commerce-guard/issues/1
- Public launch discussion: https://github.com/fxjim/agent-commerce-guard/discussions/2
Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.
- Current paid package shasum: `c4ada54b93efad97cb2525bf7248cd91ea9134a8`

## What It Includes

**Local download · v0.1.6** (Node.js 24 LTS, one-machine evaluation license)

- `acg reconcile` compares intended purchase rows with a second list or local JSON report.
- `acg evaluate` checks proposed actions, `acg scan` flags matching text in files and `acg init` copies starter files.
- Agent skill for Codex, Claude, and OpenClaw-style workflows.
- Approval log and launch checklist templates.
- Action manifest examples.
- Local HTTP evaluator.

**Separate services, integrations and public resources**

- Vercel-gated download flow.
- Hosted demo endpoint that returns sanitized decisions without echoing submitted action text.
- One-click hosted demo presets for wallet spend, production deploys, token launches, and marketplace jobs.
- Free evaluator skill for non-sensitive action manifests with an explicit local-package handoff.
- Free GitHub Action for CI policy preflight with local secret-key rejection and configurable failure behavior.
- Demo responses include paid purchase metadata and exact x402 next-action commands.
- Agent/plugin manifests for coding-agent, OpenAPI, x402, and LLM discovery.
- Copy-paste purchase guides for x402 agents and direct checkout buyers.
- Machine-readable Base USDC payment request with an EIP-681 transfer URI.
- Machine-readable payment metadata advertises both `/verify` and `/success` as post-payment unlock pages.
- Product-specific wallet checkout handoff with exact chain, token, receiver, amount, and explicit approval constraints.
- Free installable buyer skill with preflight, approval, verification, and unlock steps.
- Scan-to-pay SVG QR for mobile wallet payment.
- Homepage buyer-command section with exact x402 inspect/pay commands and copy buttons.
- Social preview image wired into OG/Twitter/schema metadata.
- Structured Product/SoftwareApplication metadata on the live homepage for search and crawler discovery.
- IndexNow key route and refreshed submitted URL batch for faster search discovery.
- Pinned GitHub launch/support issue for buyer questions and x402 integration notes.
- Public GitHub launch discussion for product context and buyer discovery.
- GitHub Pages launch page for search and buyer discovery.
- Public GitHub Gist buyer brief with exact Base/x402 purchase commands.
- GitHub Pages agent-readable mirrors for `llms.txt`, `agents.json`, `agent.json`, `offer.json`, `.well-known/agent-commerce-guard.json`, `.well-known/offer.json`, `openapi.json`, `.well-known/openapi.json`, `.well-known/ai-plugin.json`, `package-metadata.json`, `.well-known/package-metadata.json`, `status.json`, `.well-known/status.json`, `.well-known/x402`, `.well-known/agents.json`, `.well-known/agent.json`, `.well-known/purchase.json`, `pay/`, `robots.txt`, and `sitemap.xml`.
- OpenAPI 3.1 spec for paid and demo endpoints.
- x402 paid package endpoint for agent-native purchase on Base mainnet.
- x402 paid evaluation endpoint for agent-native policy decisions over POSTed action manifests.
- Discovery metadata for agent workflow validation, command-risk scoring, destructive-action review, and wallet-spend approval.
- x402 Bazaar metadata tags: `agent-commerce`, `agent-safety`, `guardrails`, `approval-gates`, `codex`, `x402`.

## Why It Exists

A policy report lists evidence to check. An approval field alone cannot prove a person agreed. You can configure the GitHub Action to fail a check. Your release workflow decides whether that failure stops deployment.

## Secure checkout and recovery

Choose only one authorized route. The free public policy review needs no payment. The local toolkit is a one-machine commercial evaluation for 1 USDC on Base. The separate hosted evaluation also costs 1 USDC. Neither product includes the integration SDK.

- Open https://agent-commerce-guard.vercel.app/pay and use the wallet order only after approval. Save the private receipt. Never send a bare transfer, post a receipt, put it in a URL or repeat an uncertain payment.
- For direct Guard orders use https://agent-commerce-guard.vercel.app/verify on the same device or restore the private receipt there. The QR opens checkout. Keep the receipt confidential. Before approving confirm Base chain 8453, the intended USDC token, recipient, amount, item and order. Older bare transfers require private assistance through the original purchase channel.
- For x402 set X-ACG-Recovery-Key to a new private random 32-byte value encoded as 64 lowercase hex characters on the authorized payment. Save it locally. Within 24 hours repeat the same method and input with X-ACG-Lookup and this key only, without any payment or signature headers. If the result is uncertain stop for reconciliation.
- An unsigned quote is informational. Stop if the quote is missing or the service is unavailable. Never switch payment routes automatically.
- Verify the downloaded archive before extraction with `shasum -a 256 agent-commerce-guard-0.1.6.tgz`. Expected SHA-256 is `731febde71a2850739a79f5e6974a1c1bcaa848f53d4e1807b39d227a7b22a66`. See the [release manifest](https://fxjim.github.io/agent-commerce-guard/release.json) and [private reporting instructions](https://github.com/fxjim/agent-commerce-guard/security/policy).
