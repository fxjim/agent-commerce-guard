// Agent Commerce Guard • free fictional exercise, v1 • evaluation terms in ../LICENSE.md
// Save as terms.cjs and run: node terms.cjs 22 21
// This plain example has no checkout connection, credentials or enforcement authority.
'use strict';
const TermsLab = (() => {
  const defaults = { minimum: 30, original: 30, final: 7, timing: 'dispatch', mode: 'window' };
  const modes = {
    window: 'Return window', missing: 'Missing return window', monthly: 'Monthly billing',
    credit: 'Store credit only', fee: '10% restocking fee', shipping: 'Three days to ship',
    merchant: 'Different seller', noBilling: 'Missing billing terms', review: 'Review pending',
    decline: 'Release declined', lost: 'Lost seller reply'
  };
  const days = (n, low = 0) => Number.isInteger(n) && n >= low && n <= 90;
  function valid(x) {
    return !!x && Object.keys(x).length === 5 && days(x.minimum, 1) && days(x.original) &&
      days(x.final) && ['dispatch', 'release'].includes(x.timing) && typeof x.mode === 'string' && Object.hasOwn(modes, x.mode);
  }
  function sample(x) {
    if (!valid(x)) throw Error('Use whole days from 0 to 90 and a buyer minimum of at least 1.');
    const first = {
      merchant: 'Print Shop', offer_id: 'widget-18', title: 'Sample print', currency: 'USD',
      unit_price: '18.00', quantity: 1, shipping: '0.00', frequency: 'once', in_stock: true,
      lead_time_days: 0, return_policy: { window_days: x.original, returnable: true,
        refund_type: 'full', restocking_fee_pct: '0' }
    };
    const last = structuredClone(first);
    const policy = last.return_policy;
    switch (x.mode) {
      case 'window': policy.window_days = x.final; break;
      case 'missing': delete policy.window_days; break;
      case 'monthly': last.frequency = 'monthly'; break;
      case 'credit': policy.refund_type = 'store_credit'; break;
      case 'fee': policy.restocking_fee_pct = '10'; break;
      case 'shipping': last.lead_time_days = 3; break;
      case 'merchant': last.merchant = 'Other Prints'; break;
      case 'noBilling': delete last.frequency; break;
    }
    return { preview: first, release: x.timing === 'release' ? last : first, dispatch: last };
  }

  // A buyer supplies the floor independently. Descriptive titles can change.
  // This is a deliberately small rule for the fictional single-item format only.
  function inspect(offers, minimum, decision) {
    if (!days(minimum, 1) || !['approved', 'pending', 'declined'].includes(decision)) {
      throw Error('Incomplete scenario');
    }
    const fixed = { merchant: 'Print Shop', offer_id: 'widget-18', currency: 'USD',
      unit_price: '18.00', quantity: 1, shipping: '0.00', frequency: 'once', in_stock: true,
      'return_policy.returnable': true, 'return_policy.refund_type': 'full',
      'return_policy.restocking_fee_pct': '0' };
    const floor = 'return_policy.window_days';
    const targets = { ...fixed, lead_time_days: '<= 2', [floor]: '>= ' + minimum };
    const trace = [];
    const codes = { missing: 'MISSING_FIELD', unusable: 'UNUSABLE_FIELD', changed: 'TERM_CHANGED',
      outside: 'OUTSIDE_BOUND', unsupported: 'UNSUPPORTED_FIELD' };
    function flatten(o) {
      const { return_policy, title, ...row } = o;
      for (const [key, value] of Object.entries(return_policy || {})) row['return_policy.' + key] = value;
      return row;
    }
    const first = flatten(offers.preview);
    for (const stage of ['preview', 'release', 'dispatch']) {
      if (stage === 'release' && decision !== 'approved') {
        const held = decision === 'pending';
        return { stage: held ? 'money' : 'release', status: held ? 'HOLD' : 'STOP',
          reason: held ? 'REVIEW_REQUIRED' : 'DECLINED', submission: held ? 'no_authority' : 'blocked_before_send',
          fields: [], trace };
      }
      const row = flatten(offers[stage]);
      const fields = [];
      for (const field of new Set([...Object.keys(targets), ...Object.keys(row)])) {
        const value = row[field];
        const bound = targets[field];
        const prior = stage === 'preview' ? null : first[field];
        let kind;
        if (!Object.hasOwn(targets, field)) kind = 'unsupported';
        else if (!Object.hasOwn(row, field)) kind = 'missing';
        else if (field === floor || field === 'lead_time_days') {
          if (!Number.isSafeInteger(value) || value < 0) kind = 'unusable';
          else if (field === floor ? value >= minimum : value <= 2) continue;
        } else if (typeof value !== typeof bound || value === '') kind = 'unusable';
        else if (value === bound) continue;
        else if (field === 'frequency' && !['monthly','weekly','daily','yearly','annually'].includes(value)) kind = 'unusable';
        else if (field.endsWith('refund_type') && !['partial','store_credit','none'].includes(value)) kind = 'unusable';
        else if (field.endsWith('fee_pct') && /^0\.0{1,2}$/.test(value)) continue;
        if (!kind) kind = prior === null || prior === value ? 'outside' : 'changed';
        fields.push({ field, kind, required: bound ?? 'documented meaning',
          observed: kind === 'unsupported' ? null : value ?? null, prior: prior ?? null,
          unit: field.endsWith('_days') ? 'days' : field.endsWith('_pct') ? 'percent' : null });
      }
      trace.push({ stage, fits: fields.length === 0, returnDays: row[floor] ?? null });
      if (fields.length) return { status: 'STOP', reason: codes[fields[0].kind],
        submission: 'blocked_before_send', stage, fields, trace };
    }
    return { stage: 'dispatch', fields: [], trace };
  }
  function evaluate(x) {
    return inspect(sample(x), x.minimum, x.mode === 'review' ? 'pending' :
      x.mode === 'decline' ? 'declined' : 'approved');
  }
  // A new scenario gets a fresh fictional seller. Only this function simulates a submission.
  function run(x) {
    const check = evaluate(x);
    const seller = [];
    if (!check.status) seller.push({ id: 'fictional-print-1', cents: 1800 });
    return report(x, check, seller, false);
  }
  function report(x, check, seller, found) {
    const pending = x.mode === 'lost' && !found;
    const result = check.status ? check : { ...check,
      status: pending ? 'UNRESOLVED' : 'RECORDED',
      reason: pending ? 'CHECK_RECEIPTS' : found ? 'RECEIPT_FOUND' : 'RECEIPT_RECORDED',
      submission: pending ? 'unknown' : 'seller_receipt' };
    return { exercise: 'fictional-print-v1', settings: { ...x }, ...result,
      mockCalls: seller.length, mockLookups: Number(found), mockLedger: seller };
  }
  function reopen(record) {
    // Consistency only. A local copy is editable and cannot authenticate an order.
    const x = record.settings;
    const check = evaluate(x);
    const found = record.mockLookups === 1 && x.mode === 'lost' && !check.status;
    const ledger = record.mockLedger;
    if (!Array.isArray(ledger) || ledger.length !== Number(!check.status) ||
        ledger.some(r => r.id !== 'fictional-print-1' || r.cents !== 1800 || Object.keys(r).length !== 2) ||
        JSON.stringify(report(x, check, ledger, found)) !== JSON.stringify(record)) throw Error('Inconsistent record');
    return record;
  }
  function lookup(record) {
    const saved = reopen(record);
    if (saved.status !== 'UNRESOLVED') return saved;
    const receipt = saved.mockLedger.find(r => r.id === 'fictional-print-1' && r.cents === 1800);
    if (!receipt) return saved;
    return report(saved.settings, evaluate(saved.settings), saved.mockLedger, true);
  }
  return { defaults, modes, sample, inspect, run, reopen, lookup };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TermsLab;
  if (require.main === module) {
    const args = process.argv.slice(2);
    try {
      let result;
      if (args[0] === 'review' && args.length === 2) {
        result = TermsLab.reopen(JSON.parse(require('node:fs').readFileSync(args[1], 'utf8')));
      } else {
        if (![0, 2, 3].includes(args.length) || args.some(v => !/^(0|[1-9][0-9]?)$/.test(v)))
          throw Error('Use node terms.cjs MINIMUM FINAL [ORIGINAL] or node terms.cjs review saved.json');
        const [minimum = 30, final = 7, original = 30] = args.map(Number);
        result = TermsLab.run({ ...TermsLab.defaults, minimum, final, original });
      }
      console.log(JSON.stringify(result, null, 2));
    } catch (e) { console.error('Cannot review this exercise. ' + e.message); process.exitCode = 1; }
  }
}
