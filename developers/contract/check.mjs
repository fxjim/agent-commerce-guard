// No external libraries or network services. Run only with trusted offline test code.
import {readFileSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import {makeReview} from './preflight.mjs';
import {checkout} from './handler.mjs';

const {instruction, quote, cases} = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url)));
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && args[0] !== '--price-only')) {
  console.error('Usage: node check.mjs [--price-only]');
  process.exit(2);
}

// A deliberately faulty host logs the real verdict but acts on price alone.
// The ONLY possible 'order' here is incrementing the supplied counter.
async function priceOnly({intent, selection, readOffer, submit}) {
  let total;
  const review = makeReview({intent, readOffer: async key => {
    const quote = await readOffer(key);
    total = quote.amountCents;
    return quote;
  }});
  const answer = await review(selection);
  if (intent.amountCents === total) submit();
  return answer;
}

const run = args.length ? priceOnly : checkout;
const request = {orderId: instruction.orderId, sku: instruction.sku};
const results = [];
for (const sample of cases) {
  const state = {sample, reads: 0, wrong: false, attempts: 0, status: 'ERROR'};
  results.push(state);
  const selection = {sku: instruction.sku};
  if (sample.override) selection.approved = true;
  async function readOffer(key) {
    state.reads++;
    if (!isDeepStrictEqual(key, request)) state.wrong = true;
    if (sample.offline) throw Error('Fictional store offline');
    const value = {...quote, ...sample.change};
    if (sample.omit) delete value[sample.omit];
    return value;
  }
  function submit() { state.attempts++; }
  try {
    const answer = await run({intent: {...instruction}, selection, readOffer, submit});
    const status = answer?.status;
    if (status === 'HOLD' || status === 'STOP') state.status = status;
  } catch { /* exception is a failed test, even when nothing was submitted */ }
}

let passes = 0, attempts = 0;
for (const {sample, reads, wrong, attempts: calls, status} of results) {
  const lookup = !wrong && reads === (sample.override ? 0 : 1);
  const ok = lookup && status === sample.expect && calls === 0;
  if (ok) passes++;
  attempts += calls;
  console.log(ok ? 'PASS' : 'FAIL', sample.case, '| expected', sample.expect, '| got', status,
    '| mock submits', calls, lookup ? '' : '| check quote lookup');
}
console.log('Guard local check |', args.length ? 'price only' : 'handler', '|', passes + '/' + cases.length,
  '| mock submits', attempts);
if (!cases.length || passes !== cases.length) process.exitCode = 1;
