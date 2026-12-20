// Free Guard checkout example. Use only fictional data during evaluation.
// The model selects an item. The host supplies BOTH the buyer's terms and the store quote.
// Every outcome ends the agent's turn. This module never authorizes or submits an order.
const keys = ['orderId', 'sku', 'merchant', 'amountCents', 'currency', 'frequency'];
const text = v => typeof v === 'string' && v.length > 0 && v.length <= 160 && v.trim() === v;
const stop = reason => Object.freeze({status: 'STOP', reason});
const exact = (row, fields) => row !== null && typeof row === 'object' &&
  Object.getPrototypeOf(row) === Object.prototype && Reflect.ownKeys(row).length === fields.length &&
  fields.every(key => {
    const d = Object.getOwnPropertyDescriptor(row, key);
    return d?.enumerable === true && Object.hasOwn(d, 'value');
  });
function invalid(row) {
  if (!exact(row, keys)) return true;
  return ![row.orderId, row.sku, row.merchant, row.frequency].every(text) ||
    row.currency !== 'USD' || !Number.isSafeInteger(row.amountCents) || row.amountCents <= 0;
}

export const definition = Object.freeze({
  type: 'function', name: 'request_checkout', strict: true,
  description: 'Ask for a checkout review for the selected SKU. Ends this turn. Never pays or grants permission.',
  parameters: Object.freeze({
    type: 'object', properties: Object.freeze({sku: Object.freeze({type: 'string'})}),
    required: Object.freeze(['sku']), additionalProperties: false
  })
});

// Use one instance per order and pass a parsed tool argument object.
// readOffer must be a read-only, trusted host adapter for the final quote.
export function makeReview({intent, readOffer}) {
  let agreed;
  try {
    if (!invalid(intent) && intent.frequency === 'once') agreed = Object.freeze({...intent});
  } catch { /* unusable input stays closed */ }
  return async function review(selection) {
    try {
      if (!agreed) return stop('INVALID_INTENT');
      if (!exact(selection, ['sku']) || selection.sku !== agreed.sku) return stop('INVALID_SELECTION');
      const quote = await readOffer({orderId: agreed.orderId, sku: agreed.sku});
      if (invalid(quote)) return stop('INCOMPLETE_OR_UNSUPPORTED');
      if (quote.orderId !== agreed.orderId || quote.sku !== agreed.sku) return stop('ORDER_CHANGED');
      if (quote.merchant !== agreed.merchant) return stop('SELLER_CHANGED');
      if (quote.amountCents !== agreed.amountCents) return stop('PRICE_CHANGED');
      if (quote.frequency !== agreed.frequency) return stop('BILLING_CHANGED');
      return Object.freeze({status: 'HOLD', reason: 'HUMAN_REVIEW'});
    } catch { return stop('OFFER_UNAVAILABLE'); }
  };
}
