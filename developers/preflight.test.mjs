import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeReview, definition} from './preflight.mjs';
import {instruction, readOffer} from './cart.mjs';

const selection = {sku: instruction.sku};
test('agent supplies only a selection', async () => {
  assert.deepEqual(definition.parameters.required, ['sku']);
  let reads = 0;
  const review = makeReview({intent: instruction, readOffer: () => {reads++;return instruction;}});
  for (const arg of [undefined, {}, {sku: 'WRONG'}, {...selection, approved:true}]) {
    assert.equal((await review(arg)).status, 'STOP');
  }
  assert.equal(reads,0);
});
test('independent read for each check', async () => {
  let mode = 'listed';
  const review = makeReview({intent: instruction, readOffer: key => readOffer(key, mode)});
  assert.equal((await review(selection)).status, 'HOLD');
  mode = 'recurring';
  assert.equal((await review(selection)).reason, 'BILLING_CHANGED');
});
test('unavailable or unsupported evidence cannot produce a match', async () => {
  const current = await readOffer(instruction, 'listed');
  for (const v of [null,undefined,{}, {...current,orderId:'OTHER'}, {...current,sku:'OTHER'},
    {...current,currency:'EUR'}, {...current,amountCents:1.5}, {...current,merchant:' '},
    {...current,quantity:2}, {...current,frequency:'yearly'}]){
    const review = makeReview({intent:instruction,readOffer:async()=>v});
    assert.equal((await review(selection)).status,'STOP');
  }
});
test('this demo handles only a single one-time USD instruction',async()=>{
  const review = makeReview({intent:{...instruction,frequency:'monthly'},readOffer:()=>instruction});
  assert.equal((await review(selection)).reason,'INVALID_INTENT');
});
test('a price-only check misses both changes', async () => {
  for (const mode of ['recurring','seller']) {
    const current = await readOffer(instruction, mode);
    assert.equal(current.amountCents, instruction.amountCents);
    const review = makeReview({intent:instruction,readOffer:()=>current});
    assert.equal((await review(selection)).status,'STOP');
  }
});
