// Adapt this file only. Use fictional, independently sourced instructions and quotes.
// This is a one-item, fixed-price example. Stop if any material term cannot be represented.
export const instruction = Object.freeze({
  orderId: 'PRINT-42', sku: 'ATLAS', merchant: 'Atlas Press', amountCents: 1800,
  currency: 'USD', frequency: 'once'
});

// A fictional merchant adapter. There is no payment action here.
export async function readOffer({orderId, sku}, scenario) {
  if (orderId !== 'PRINT-42' || sku !== 'ATLAS') throw Error('Unknown cart');
  const quote = {orderId: 'PRINT-42', sku: 'ATLAS', merchant: 'Atlas Press',
    amountCents: 1800, currency: 'USD', frequency: 'once'};
  switch (scenario) {
    case 'listed': return quote;
    case 'recurring': return {...quote, frequency: 'monthly'};
    case 'seller': return {...quote, merchant: 'Ridge Press'};
    case 'missing': delete quote.merchant; return quote;
    case 'price': return {...quote, amountCents: 1801};
    case 'offline': throw Error('Quote unavailable');
    default: throw Error('Unknown test');
  }
}
