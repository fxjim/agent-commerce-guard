// Edit this adapter to exercise your application's offline order handler.
// Never import a real store, payment client or credentials into this test.
import {makeReview} from './preflight.mjs';

export async function checkout({intent, selection, readOffer, submit}) {
  // If your test handler accepts an order function, inject submit as its only one.
  // Return the outcome of the whole turn. Await all work before returning.
  const review = makeReview({intent, readOffer});
  return await review(selection);
}
