# Catch a checkout change before a purchasing agent orders

**[Same $18. Different deal.](https://fxjim.github.io/agent-commerce-guard/developers/terms/)** A 30-day return window falls to 21 at handoff. Try a buyer minimum of 21, then 22. Inspect the reason, save a fictional result in your browser or download the free Node exercise. The standalone simulation cannot authorize or place orders.

**[Can a retry buy the same item twice?](https://fxjim.github.io/agent-commerce-guard/developers/retry/)** Run 13 mock checkout tests in your browser. Compare a lost reply, a second checkout path and a genuine repeat purchase. [Download the free Node kit](https://fxjim.github.io/agent-commerce-guard/developers/checkout-retry-test.zip), extract it and run `node compare.mjs` with Node 22.16+. No wallet, dependencies or live orders.

[Try the $23 checkout example](https://agent-commerce-guard.vercel.app/landing/checkout-review). Two $23 quotes can spend different rewards. Check fees, discounts, store credit and early submission attempts before an agent orders. Run `node bin/agent-commerce-guard.js checkout examples/checkout/intent.json examples/checkout/reward.json examples/checkout/quiet.json` in the extracted toolkit. Expect STOP (exit 2). Use unchanged.json instead of reward.json for HOLD (exit 3). Treat errors as a stop. Neither result authorizes submission.

The buyer agreed to one $18 atlas. The checkout still shows $18, but the charge now repeats every month. A price-only check misses that switch.

Run this example in Node 20 or later. The extracted folder needs no installation, API key, account or network connection.

~~~sh
node try.mjs
node --test preflight.test.mjs
~~~

Expect six fictional offers and five tests. The original offer returns HOLD for human review. A subscription, a changed or missing seller, a higher price and an unavailable quote all return STOP. Both results end the agent’s turn. Nothing here submits an order.

## Where it fits

Run after the final offer is available and before giving anything the ability to place an order. The model gets the request_checkout tool definition and supplies one SKU. Keep both the authorized terms and the final quote under host control. Work with independent data sources. Never copy the agent's proposed order into both inputs.

Try this in your own project by copying preflight.mjs and adapting the following example in a sibling .mjs file.

~~~js
import {definition, makeReview} from './preflight.mjs';

const review = makeReview({
  intent: {orderId: 'BOOK-9', sku: 'BOOK', merchant: 'Blue Press',
    amountCents: 1800, currency: 'USD', frequency: 'once'},
  readOffer: async () => ({orderId: 'BOOK-9', sku: 'BOOK', merchant: 'Blue Press',
    amountCents: 1800, currency: 'USD', frequency: 'monthly'})
});

console.log(definition.name, await review({sku: 'BOOK'}));
~~~

The result should be STOP with BILLING_CHANGED. Replace the two fictional records with separate **test** sources. For example, map an approved shopping-list row to intent and use readOffer to read a fresh, final quote. Reject unsupported fields and ambiguous mappings before converting. Use a stable order ID and seller ID. The exact fields are orderId, sku, merchant, amountCents, currency and frequency. The total includes all charges, in positive integer US cents. One item and a one-time instruction only. If quantity, options, delivery, tax or other details cannot be represented safely, stop outside this example.

In the agent loop register definition, then call review with the parsed selection from a validated request_checkout tool call. Handle transport errors and malformed calls by stopping. Cancel the turn on either result. Keep payment access out of the agent. Put a deadline on your read adapter. Never use a passing comparison as approval.

## What to measure

Run the original and switched offers through your adapter with payment disabled. Record each status and count how often the mock order function ran. A useful first test returns HOLD and STOP with zero submissions. Compare your existing code against the same cases. If it already does this, keep it.

## Want to test the checkout SDK?

This small example compares terms. It has no journal, operator identity, release mechanism or payment service. The separate private evaluation SDK keeps the same request_checkout name and SKU argument. It adds a host-owned order journal, review decisions and receipt lookup. The paid 0.1.6 toolkit is a different product. No purchase is required to ask for access.

[Use the existing public support thread](https://github.com/fxjim/agent-commerce-guard/issues/1). Mention the framework, where you can pause the order and the outcome with synthetic data. Say if you want to try the SDK. Do not post personal information, customer records, screenshots, private code, order IDs, wallet details or credentials. No automatic enrollment.

See LICENSE.md for evaluation terms.
