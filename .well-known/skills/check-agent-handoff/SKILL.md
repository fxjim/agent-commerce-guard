---
name: check-agent-handoff
description: Run a free local self-test for a lost checkout or robot reply. Interpret fictional counters across two paths, test a shared spending limit and distinguish payment from completion. Never authorizes action.
compatibility: Node.js 22.16 or later. No packages, credentials or network needed after download.
---

# Check a handoff

From this skill folder run `node scripts/check.cjs`. No arguments. Read the one JSON line.
Require exit 0, `ok: true`, `mode: fictional_self_test` and six successful checks.
The self-test checks the example only. If anything differs, stop. Never retry a payment or robot command based on this output.

## Use your disconnected test double

Keep live routes, real identifiers and secrets out of this exercise. Use a shared $10 limit and fictional USD cents. Count attempts at entry to each mock service, before it handles duplicates. Let queued work finish.

1. Approve one $6 job. Save its result but withhold the answer. Restart the caller. Let a second path present that approval. Count requests, charges, starts, completions and distinct results matched to both the original job and payment. Count the same receipt once. A charge or an accepted request alone leaves completion unknown.
2. In a fresh test race two different $6 approvals against the same $10. Record total cents committed, including holds. Count a settled hold only once.
3. Under that same limit try a separately approved $4 job. Count its requests, charges and completions separately.

Set `twoPathMock` true only for a purchasing agent and two paths into one disconnected checkout with independent mock seller or controller counts and a simulated payer. Use null for a missing measurement. For a checkout, track fulfillment start and delivery separately. For a robot use motion start and measured completion.

```js
const { assess } = require('./scripts/check.cjs')
const result = assess({
  twoPathMock: lab.ready,
  requests: seller.attempts, charges: payer.debits,
  starts: work.starts, completions: work.done, matchedResults: lab.linkedResults,
  raceCents: race.committedCents,
  freshRequests: fresh.attempts, freshCharges: fresh.debits, freshCompletions: fresh.done
})
```

Use your mock counters in place of those names. The script accepts no checkout input from the command line. The host owns evidence, approval, spending and all physical actions. This comparison cannot verify your counters or enforce a limit.

- `run_disconnected_mock` means try the three checks above. The demonstration never qualifies a buyer.
- `hold_and_lookup_original` means keep the amount unavailable and find the original job and payment. Do not resubmit.
- `collect_mock_evidence` or `use_free_example` means fix the observations or use the [free retry exercise](https://fxjim.github.io/agent-commerce-guard/developers/retry/).
- `keep_controls_skip_paid_work` means keep your passing checks and skip paid work.
- `ask_owner_to_review_fit` means a repeat or overspend warrants human review. Confirm the gap is reproducible first. Only the owner may consider the [$500 two-path pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/#fit). Never contact anyone, submit a form or purchase on this signal.

Any other response means stop. Keep test records local.
