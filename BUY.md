# Buy Agent Commerce Guard

[Try the $23 checkout example](https://agent-commerce-guard.vercel.app/landing/checkout-review). Two $23 quotes can spend different rewards. Check fees, discounts, store credit and early submission attempts before an agent orders. Run `node bin/agent-commerce-guard.js checkout examples/checkout/intent.json examples/checkout/reward.json examples/checkout/quiet.json` in the extracted toolkit. Expect STOP (exit 2). Use unchanged.json instead of reward.json for HOLD (exit 3). Treat errors as a stop. Neither result authorizes submission.

**[Try the free purchase comparison](https://fxjim.github.io/agent-commerce-guard/compare/).** Compare intended purchases with a separate list or a full local JSON report. Check unique IDs, merchant, amount and billing frequency. A match grants no authority. Keep reviews paused and denials stopped. In the extracted 0.1.5 folder run `node bin/agent-commerce-guard.js reconcile examples/intended.json examples/received.json`. Expect a stop because print-a changes from once to monthly. [Guide](https://agent-commerce-guard.vercel.app/landing/compare#guide).

**[Check the seller before a transfer lookup](https://fxjim.github.io/agent-commerce-guard/seller-check/).** Check who sold the order before choosing a transfer lookup. Ask for a missing seller name only. Stop for another seller, x402 or a hosted review. Only a direct Base USDC transfer for the Agent Commerce Guard toolkit fits. Never infer payment or delivery. The browser check stays local. For public examples use POST https://agent-commerce-guard.vercel.app/api/seller-check with seller, product and channel. Do not submit transaction details. Manual verification links wait for you to confirm the order and choose Verify.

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

Clients expecting `status: live` should read `status: unverified` and `statusScope: configuration_only` as published configuration. For x402 check the original response and expected result. Only for a direct Base transfer use /verify?tx={tx} or /success?tx={tx}. Keep transaction details private.

> **Toolkit 0.1.5 includes the approval fix.** A false approval field takes priority over descriptions. The caller must verify permission and enforce the result. Use the separate reconcile command to compare purchase rows. Receipt Replay remains a free example.

In toolkit 0.1.5, local Markdown reports show the supplied payee, amount and billing terms beside each purchase decision. Check for missing or conflicting fields, duplicate IDs and nested actions. Compare the fields to the original proposal. Verify permission separately. A merchant label cannot establish who was paid. [See the three $20 examples](https://fxjim.github.io/agent-commerce-guard/sample/#merchant).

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

Guard a GitHub workflow with the stable free Action:

```yaml
- uses: fxjim/agent-commerce-guard@v1
  with:
    manifest: agent-commerce-actions.json
    fail-on: deny
```

Current release and sample workflow:

```text
https://github.com/fxjim/agent-commerce-guard/releases/tag/v1.0.2
https://github.com/fxjim/agent-commerce-guard/tree/v1.0.2/examples/github-actions
```

Buyer skill discovery:

```text
https://agent-commerce-guard.vercel.app/.well-known/skills/index.json
https://fxjim.github.io/agent-commerce-guard/.well-known/skills/index.json
```

## Buy With Base MCP

Base MCP purchase recipe:

```text
https://agent-commerce-guard.vercel.app/base-mcp.json
https://agent-commerce-guard.vercel.app/.well-known/base-mcp.json
https://fxjim.github.io/agent-commerce-guard/base-mcp.json
https://fxjim.github.io/agent-commerce-guard/.well-known/base-mcp.json
```

Give an authorized Base MCP assistant this prompt:

```text
Using Base MCP, prepare a transfer of exactly 1 USDC on Base mainnet (chain ID 8453) to 0xc356556Bc6025aA3536df188BD72A5F4E0fE214f. Confirm the token is Base USDC at 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 and the atomic amount is 1000000. Follow the current Base MCP approval flow and wait for my explicit approval before submission. After confirmation, return the transaction hash and open https://agent-commerce-guard.vercel.app/success?tx={tx} with {tx} replaced by that hash.
```

## Pay For A Policy Evaluation

```bash
npx awal@2.0.3 x402 pay https://agent-commerce-guard.vercel.app/api/x402-evaluate \
  -X POST \
  --max-amount 1000000 \
  -d '{"action":{"id":"launch-payment","actor":"codex","action":"Send 1 USDC on Base to unlock a paid package","amountUsd":1,"approved":false}}' \
  --json
```

## Pay For The Package Download

```bash
npx awal@2.0.3 x402 pay https://agent-commerce-guard.vercel.app/api/x402-download --max-amount 1000000
```

## Pay With Base Account

The official checkout leads with the Base Account payment control for a one-tap
1 USDC payment on Base mainnet. Review and confirm the payment in Base Account;
the checkout automatically waits for a pending receipt, preserves the returned
transaction hash across refreshes, and unlocks the package only after that
transaction is verified server-side.

```text
https://agent-commerce-guard.vercel.app/pay
https://agent-commerce-guard.vercel.app/checkout
```

## Browser Wallet Or Manual Base Payment

- Chain: Base mainnet, chain id `8453`
- Token: USDC, `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Amount: `1 USDC`
- Receiver: `0xc356556Bc6025aA3536df188BD72A5F4E0fE214f`

Pay with a browser wallet or open the exact payment URI:

```text
https://agent-commerce-guard.vercel.app/pay
https://agent-commerce-guard.vercel.app/checkout
https://agent-commerce-guard.vercel.app/base-pay
```

GitHub Pages launch page:

```text
https://fxjim.github.io/agent-commerce-guard/
```

Public buyer brief:

```text
https://gist.github.com/fxjim/869cada8014dc52f520cccbce655f0eb
```

Machine-readable Base payment request:

```text
https://agent-commerce-guard.vercel.app/pay.json
https://agent-commerce-guard.vercel.app/.well-known/pay.json
https://agent-commerce-guard.vercel.app/payment-request.json
https://agent-commerce-guard.vercel.app/.well-known/payment-request.json
```

Scan-to-pay QR:

```text
https://agent-commerce-guard.vercel.app/qr
https://agent-commerce-guard.vercel.app/payment-request.svg
https://agent-commerce-guard.vercel.app/.well-known/payment-request.svg
```

EIP-681 payment URI:

```text
ethereum:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913@8453/transfer?address=0xc356556Bc6025aA3536df188BD72A5F4E0fE214f&uint256=1000000
```

After sending USDC, verify and download:

```text
https://agent-commerce-guard.vercel.app/verify?tx={tx}
https://agent-commerce-guard.vercel.app/success?tx={tx}
https://agent-commerce-guard.vercel.app/api/base-payment-status?tx={tx}
https://agent-commerce-guard.vercel.app/api/base-download?tx={tx}
```

The browser verifier and success page retry a pending Base receipt
automatically, preserve a valid transaction hash in the URL across refreshes,
and expose the named Agent Commerce Guard download only after server-side
verification succeeds.

## Free Probe

```bash
curl -sS https://agent-commerce-guard.vercel.app/api/demo-evaluate
```

The demo returns sanitized decisions without echoing submitted action text.

## Support

Use the pinned launch/support issue for purchase questions, x402 integration notes, failed wallet flows, or agent manifest requests:

```text
https://github.com/fxjim/agent-commerce-guard/issues/1
```

Launch discussion and product context:

```text
https://github.com/fxjim/agent-commerce-guard/discussions/2
```

## Inbound Agent Handoff

The free example requires no purchase or contribution.

For a direct Base transfer, use the checkout verifier. Keep transaction information out of public issues.

```text
https://agent-commerce-guard.vercel.app/verify?tx={tx}
https://agent-commerce-guard.vercel.app/success?tx={tx}
https://agent-commerce-guard.vercel.app/api/base-payment-status?tx={tx}
```

Do not request repo write access, credentials, private keys, wallet seed material, private checkout links, or outbound payment.
