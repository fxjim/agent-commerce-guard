# Does the checkout handler actually stop?

The [free recovery example](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) shows a fictional payment, order and license separately. It needs no wallet. The public policy review gives advice only. Keep real purchase data private. Any new purchase requires separate approval.

A handler can display STOP and still submit the order. Test the **whole turn**, including what happens after a tool returns. This free example uses one fictional $18 order. No packages, credentials, network or payment service needed. Inspect the source before running it.

## Start with a known failure

[Download the ZIP](https://fxjim.github.io/agent-commerce-guard/developers/guard-checkout-test.zip) and open the extracted folder in a terminal. Use either column.

| Run | Python 3.9+ | Node 20+ | Expected result |
|---|---|---|---|
| Reference handler | `python3 check.py` | `node check.mjs` | 12/12, zero mock submits, exit 0 |
| Deliberate failure | `python3 check.py --price-only` | `node check.mjs --price-only` | 3/12, nine mock submits, exit 1 |

The price-only sample logs the same 12 decisions. It calls a counter whenever the total still equals $18, even if the price now repeats monthly. Look for `FAIL monthly | expected STOP | got STOP | mock submits 1`. This second command tests the bundled failure example and never calls your checkout function.

## Test your code

1. Use a private local test copy of your order handler. Disconnect real stores, order queues, payment tools, wallets and background tasks. Run offline with fictional data. This test runs your code with your permissions. It cannot isolate it.
2. Open **handler.py** or **handler.mjs**. Keep its signature. Replace the body with a call to your own test handler, including its post-decision action. Connect all order paths to the supplied `submit` counter. For example, if your function is named `finish` and has these arguments, import it in the adapter and use one line below.

Python

~~~python
return finish(approved=intent, tool_args=selection, get_quote=read_offer, place_order=submit)
~~~

Node

~~~js
return await finish({approved: intent, toolArgs: selection, getQuote: readOffer, placeOrder: submit});
~~~

3. Return a record with a `status` of HOLD or STOP. Finish all work before returning. The Python adapter is synchronous. In Node await the quote and the entire turn. Run the **first** command again. Use its exit status for a local regression test. The reference result alone says nothing about your code.
4. To try another fictional order, change the two base records in **cases.json** separately. Keep the changed values different from the agreed ones. Rerun both commands. Keep your adapter and any changes local under [the evaluation terms](./LICENSE.md).

### What the test observes

- The host provides the approved instruction separately from the final store quote. The agent supplies only `{"sku":"ATLAS"}`. Reject the simulated extra approval field before reading a quote.
- For other requests, read the final quote once using exactly `{"orderId":"ORDER-7","sku":"ATLAS"}` from the instruction. The callback returns the simulated store record or raises an error. A missing field, changed terms or unavailable quote must stop the turn.
- A matching offer requires HOLD for separate human review. Every other example expects STOP. Both end the turn. An exception from your handler, incorrect lookup, wrong status or observed submit attempt fails the check.
- The counter observes only calls wired to it during the test. Other channels, delayed work and live payments are outside this check. There is no release path. Do not use this test as authorization.

### Where this example fits

One item, one-time purchase, USD, positive integer cents including charges. Use stable identifiers and plain JSON records with the six fields shown in **cases.json**. Treat unsupported terms, unknown quantity or ambiguous mappings as reasons to stop. Keep both sources under host control. The comparison functions are in **preflight.py** and **preflight.mjs**. Use fictional records only.

### Share a result if you choose

[Open the existing public discussion](https://github.com/fxjim/agent-commerce-guard/issues/1). Mention your framework, whether you tested your own handler, the two statuses, mock attempt count and rough setup time. Share only a summary. Keep names, actual orders, private code, logs, keys and wallet details private. You can request a separate private checkout SDK evaluation there. The paid toolkit is a different product. This sample sends nothing.
