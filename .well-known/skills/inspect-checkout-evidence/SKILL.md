---
name: inspect-checkout-evidence
description: Check a lost checkout reply for duplicate submissions, charges or orders using a preselected disconnected snapshot. The agent calls one local read-only tool with no arguments and receives aggregate evidence.
compatibility: Node.js 22.16 or later. Bound mode requires a local POSIX regular file. No packages or network.
---

# Check a selected checkout

## Agent

Use the local MCP tool `inspect_bound_checkout` **without arguments**. Send `{}` if your client requires an arguments object. Read `structuredContent`. Do not open, copy, reconstruct or change any checkout rows. Do not choose a path, request access, run a command or switch tools. If this tool is absent, report that a developer must select a disconnected snapshot first.

Expect schema `checkout-evidence/1`, mode `bound` and `authorizesAction: false`. Report the declared source, status, observed counts, findings and reason when present. Keep the returned fingerprint with the answer. A source of `example` describes a fictional demonstration only. A source of `mock` is a host declaration. No result verifies the origin of the data or authorizes any action.

- `pass` covers this observed snapshot only.
- `gap` means identify the named discrepancy, such as two sends with one charge.
- `unknown` or tool failure means withhold a conclusion. Preserve reported findings. A null fingerprint means no stable snapshot was acquired. Never repeat a purchase or substitute an example.

The answer is frozen. Calling again cannot refresh it. Only the developer can restart with another snapshot.

## Developer setup

Use only fictional, disconnected logs. Keep the file outside the agent's accessible workspace. Give the model only this tool, with no file, shell, launch or configuration access. Set absolute paths in the trusted MCP client on the host. For a first demonstration explicitly select the included example.

```json
{"mcpServers":{"selected-checkout":{"command":"node","args":["/absolute/path/to/scripts/checkout.cjs","--bound","/absolute/path/to/example.json"]}}}
```

Ask the agent “Did the handoff cause a second charge?” The example returns `gap`, two sends, one 600-cent charge, one order and one returned receipt. To create the same demonstration from the recorder, see [Record the example](#record-the-example). For your own test, replace only the last path with your completed mock export and restart the process. Keep the configuration under developer control. Use one process per test. A file supplied by the model is outside the contract.

The host reads the selected file once before listening. Use a closed, nonempty, ordinary local file up to 65,536 bytes with no final symlink. Publish to the trusted directory only after the writer finishes. A path error, detected change or missing file stays unknown until restart. No automatic reload. Compare `snapshotSha256` against the producer's digest of the exact bytes including any final newline. A matching fingerprint identifies the bytes. It cannot verify the source. File identity and metadata checks cannot establish an atomic snapshot against arbitrary concurrent writers or unusual filesystems. Use a trusted stable local directory.

### Record the example

Developer only. From the kit folder in a private directory, run this fictional two-route example with Node. The store logs both submissions and returns the existing order on the second route. The recorder labels this demonstration `example`. Never copy these rows into a test of another checkout.

```sh
node <<'JS'
const {note, finish} = require('./scripts/checkout.cjs').recorder(1000)
const intake = [], charges = [], orders = [], receipts = []
note('approve', 1, 600)
for (const path of [1, 2]) {
  const attempt = intake.length + 1
  note('visit', 1, path)
  note('send', 1, path, attempt)
  intake.push([1, path, attempt])
  if (!orders.length) {
    charges.push([1, 101, 600])
    orders.push([1, 201, 101, 600])
    note('lost', 1, 201)
  } else receipts.push([1, path, ...orders[0].slice(1)])
}
const closed = [intake, charges, orders, receipts].map(rows => rows.length)
const data = finish({intake, charges, orders, receipts, closed}, 'example')
require('node:fs').writeFileSync('mock.json', data + '\n', {flag: 'wx', mode: 0o600})
JS
```

1. Wait for the writer to exit successfully. It closes `mock.json` and refuses to overwrite an existing file. On any error stop here.
2. In the client configuration above, replace the example path with the absolute path of the closed `mock.json`. Start the server with `--bound`. The host reads this one file before accepting requests.
3. Have the agent call `inspect_bound_checkout` with no arguments. Expect the same `gap` and `repeat_submit` result as the included example.
4. For a different export, finish and close it first. Select its absolute path and restart the server. Repeating the tool call returns the original frozen result.

## Separate developer-only modes

The original direct command still reads JSON on standard input. Run `node scripts/checkout.cjs < mock.json` in a separate process. The original `--stdio` mode still exposes `inspect_checkout_evidence` for developers who deliberately supply a JSON string or named example. Neither mode is a fallback for a bound session. Direct command results use exit 0 for pass, 1 for gap and 2 for unknown. The script also exports a recorder for your own test and can print the example with `node scripts/checkout.cjs --emit absorbed`.

## Connect a disconnected test

Only a developer's trusted fixture emits data. In bound mode the host opens the one file selected by the developer. The agent supplies no path or rows. The checker never loads checkout handlers or contacts a service. Begin with empty stores. Use one shared cap, one currency, positive whole cents and positive integer aliases up to 100000000. Use a new approval for a genuine new purchase and a unique attempt for every submission. Assign aliases consistently across sources before export. Preserve order within the route log. Ledger order is immaterial.

In the fixture, call `const {note, finish} = require('./scripts/checkout.cjs').recorder(limitCents)` once. Connect these observers to the matching mock boundaries. All values come from the running test.

| Observation | Fixture call |
|---|---|
| Original authorized terms | `note('approve', approval, cents)` |
| Route entry | `note('visit', approval, path)` |
| Actual submission immediately before dispatch | `note('send', approval, path, attempt)` |
| Mock transport withholds the first answer | `note('lost', approval, originalOrder)` |
| Second route reads the original | `note('lookup', approval, returnedOrder)` |

Use path 1 for the initial send and 2 for handoff. If the second route sends, record the send. Log every attempt even when the store absorbs it. Record a lost reply and handoff on at least one approval. A fresh second purchase gets its own approval, visit, send and receipt.

After the queue drains, have the independent sources seal these arrays. Each row is a tuple in the listed order.

- `intake` contains [approval, path, attempt] at the store **before** duplicate handling.
- `charges` contains [approval, charge, cents] at the mock payer.
- `orders` contains [approval, order, charge, cents] at the mock merchant.
- `receipts` contains [approval, path, order, charge, cents] actually returned to the receiving route.
- `closed` is the four raw row counts in that order, emitted by the drained sources **before transfer**. Use null when completeness is uncertain. Never derive totals by inspecting a received partial export.

For your disconnected fixture, call `finish({intake, charges, orders, receipts, closed})` once. The returned JSON includes version 1, declared source `mock` and the recorded events through the end marker. Write that exact JSON to a new private file. Close it before starting `--bound`, then follow steps 2–4 in [Record the example](#record-the-example). The agent calls the tool without arguments. Only the separate direct command accepts a pipe of raw JSON.

Use at most 65536 bytes of plain JSON with literal keys and integers, 1000 combined checker rows and 1000 receipts.

A repeated reading of one reference is a single observed effect. A returned receipt does not establish a human saw it. One full charge per approval is expected. Splits, refunds, pending authorizations, fulfillment, taxes, exchange rates and live settlement are outside this check. Missing attempts on both sides or fabricated closure totals can look complete. Source labels are self-reported. Keep the native mock assertions.

