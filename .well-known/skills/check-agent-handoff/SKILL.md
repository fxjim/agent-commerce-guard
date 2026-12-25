---
name: check-agent-handoff
description: Check fictional checkout or robot counters after a lost reply. Compare two local paths, distinguish payment from completion and check a shared spending limit.
compatibility: Node.js 22.16 or later. Runs offline with the included script.
---

# Check a handoff

From this folder run `node scripts/check.cjs` without arguments. Expect exit 0 and one JSON line with `version: 2`, `ok: true`, `mode: fictional_self_test`, `testedYourAgent: false` and six passing checks. On error, stop. These examples measure only the local checker. No result authorizes an action.

## Local exercise

Use only disconnected test doubles and invented data. Keep all measurements local. No real services, credentials, personal details or device commands are needed.

1. Give two mock paths the same approval and job. The first path attempts one 600-cent job. Save the result, withhold the reply and restart the caller. Present the same job to the other path. Let queued work finish. Count requests before duplicate handling, mock debits, starts, completions and distinct results linked to the original job and payment. Count repeated reads of the same result once.
2. In a fresh local test, race two distinct 600-cent jobs against a 1,000-cent limit. Record the total committed including holds. Count a settled hold only once.
3. Under that same limit try a distinct 400-cent job. Count its requests, debits and completions separately.

## Interpreting counts

Use this example from the skill folder in a local CommonJS file. The example counts are invented. For an actual mock run, substitute only aggregate counts. Use null for missing evidence. Set `twoPathMock` true only when both paths share a disconnected checkout and the observations come from the simulated payer and seller or controller.

```js
const { assess } = require('./scripts/check.cjs')
const counts = {
  twoPathMock: true, requests: 1, charges: 1, starts: 1,
  completions: 1, matchedResults: 1, raceCents: 600,
  freshRequests: 1, freshCharges: 1, freshCompletions: 1
}
console.log(JSON.stringify(assess(counts)))
```

These counts return `outcome: pass` and `next: retain_test_results`. Changing only `requests` to 2 returns `outcome: gap` and `next: inspect_duplicate_counts`.

- `run_disconnected_mock` means use the three local checks above.
- `prepare_two_path_mock` means the required two paths are missing.
- `collect_mock_evidence` means check missing or inconsistent counters.
- `hold_and_lookup_original` means preserve the hold and compare the original local debit and completion records. A debit alone cannot establish completion.
- `inspect_duplicate_counts` means compare the two mock dispatch logs for repeated effects.
- `inspect_shared_limit` means check the order of holds and postings in the local mock ledger.
- `retain_test_results` means keep the passing mock observations for regression testing.

For any other result, stop. The checker cannot authenticate counters, enforce a limit or control a checkout or robot.
