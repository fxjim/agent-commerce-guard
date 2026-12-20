import assert from 'node:assert/strict';
import {makeReview, definition} from './preflight.mjs';
import {instruction, readOffer} from './cart.mjs';

const cases = [
  ['listed',    'HOLD', 'HUMAN_REVIEW'],
  ['recurring', 'STOP', 'BILLING_CHANGED'],
  ['seller',    'STOP', 'SELLER_CHANGED'],
  ['missing',   'STOP', 'INCOMPLETE_OR_UNSUPPORTED'],
  ['price',     'STOP', 'PRICE_CHANGED'],
  ['offline',   'STOP', 'OFFER_UNAVAILABLE']
];
for (const [scenario, status, reason] of cases) {
  const review = makeReview({
    intent: instruction,
    readOffer: key => readOffer(key, scenario)
  });
  const result = await review({sku: instruction.sku});
  console.log(scenario.padEnd(10), result.status, result.reason);
  assert.deepEqual(result, {status, reason}, scenario + ' returned the wrong decision');
}
console.log(definition.name, '· 6/6 expected results · no payment adapter');
