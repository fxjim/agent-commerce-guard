# Can a second session buy the same order again?

The [free recovery example](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) shows a fictional payment, order and license separately. It needs no wallet. The public policy review gives advice only. Keep real purchase data private. Any new purchase requires separate approval.

Run `node compare.mjs` in this folder with Node 22.16 or later. No install, secret, service or card is needed. Use only disconnected mock code with live checkout routes and credentials removed.

Read the two columns side by side. Both use the same deliberately incomplete handler. Only its memory key changes. One uses the checkout order ID and the other uses the original buyer request. Expect 6 then 10 of 13 scenarios to pass. Both still fail three billing tests. The set in example.mjs lasts only for this process. It cannot protect a deployment across restarts or multiple workers.

## Try your adapter

Run `node mine.mjs` for a detailed trace. It exits 2 while any case fails. In mine.mjs replace `makeExample(true)` with your own **test-only** implementation. The runner invokes it separately for each session. Use a fresh checkout instance each time, with one shared, initially empty test store for the run. Simulate both the item and cart routes. Keep the request reference under host control and retain unresolved attempts. Do not use the item or price as a purchase reference.

- Read the independently supplied intent and the fresh raw seller response from readQuote(). Compare the complete offer before every decision and again after the final decision. The seller allows frequency or billing_cycle, plus an optional consistent recurring flag. Repeated keys, missing terms and conflicts must stop.
- Ask decide('money') and then decide('release') only if the quote still matches. A refusal ends the session. Read the final offer once more before submission.
- Wire payment() and order() into the actual mock adapters at entry, including attempts that fail. These functions count and may throw. Await all work. Return 'recorded', 'blocked' or 'unknown'. Keep uncertain orders closed to retry. No routes may run later or outside these hooks.
- Each row scores the decision separately from the ordered count of mock calls. An early call fails, even when the final status is correct. A repeated submission is a failure even if a merchant would deduplicate it.

This exercise tests only the supplied fixtures and observed hooks. It cannot establish a live payment or enforce a store's behavior. Keep results local and share only aggregate counts for fictional cases. Use an independent check of approved intents, a shared durable record and provider-side retry controls in real applications.
