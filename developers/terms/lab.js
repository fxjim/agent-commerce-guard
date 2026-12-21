'use strict';
(() => {
  const el = id => document.getElementById(id);
  const show = (id, value) => { el(id).textContent = value; };
  const key = 'acg:fictional-terms:v1';
  const presets = { short: {}, ok: { minimum: 21, final: 21 }, no: { minimum: 22, final: 21 },
    missing: { mode: 'missing' }, lost: { mode: 'lost' } };
  const stages = { preview: 'First offer', release: 'Release check', money: 'Budget review', dispatch: 'Final handoff' };
  const labels = { 'return_policy.window_days': 'Return window', frequency: 'Billing',
    'return_policy.refund_type': 'Refund', 'return_policy.restocking_fee_pct': 'Restocking fee',
    lead_time_days: 'Time to ship', merchant: 'Seller' };
  const buttons = Array.from(document.querySelectorAll('[data-example]'));
  for (const [value, label] of Object.entries(TermsLab.modes)) el('mode').add(new Option(label, value));
  let current;
  function readSaved() {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    if (raw.length > 5000) throw Error();
    return TermsLab.reopen(JSON.parse(raw));
  }
  function savedState(message) {
    let available = false, stored = false;
    try {
      stored = localStorage.getItem(key) !== null;
      available = !!readSaved();
    } catch {
      message = stored ? 'Saved copy is unreadable. Clear it or save a new example.' : 'Storage unavailable. Use the offline example to keep a result.';
    }
    el('open').disabled = !available;
    el('clear').disabled = !stored;
    show('notice', message || (available ? 'One saved result. Save replaces it.' : 'Optional · Save one example on this device.'));
  }
  function tell(r) {
    const issue = r.fields[0];
    if (issue) {
      const name = labels[issue.field];
      if (issue.kind === 'missing') return [name + ' missing', 'The seller left this term out. Its value is unknown.',
        'Get explicit seller terms before a fresh review.'];
      if (issue.field === 'return_policy.window_days') {
        return ['Return window too short', 'The buyer needs ' + r.settings.minimum + ' days. The seller offers ' + issue.observed + '.' +
            (issue.prior === null ? ' The first offer already misses that limit.' : ' The first offer had ' + issue.prior + '.'),
          'Keep this order stopped. Review a new offer separately.'];
      }
      const unit = issue.unit === 'percent' ? '%' : issue.unit === 'days' ? ' days' : '';
      const format = v => String(v).replaceAll('_', ' ') + unit;
      return [name + ' changed', 'Buyer requires ' + format(issue.required) + '. Seller offers ' + format(issue.observed) + '.',
        'Stop here. The same $18 price cannot resolve this change.'];
    }
    if (r.status === 'HOLD') return ['Waiting for review', 'The first offer fits. Budget approval is still missing.', 'Wait for the trusted host to decide.'];
    if (r.reason === 'DECLINED') return ['Release declined', 'Matching terms cannot override a refusal.', 'Keep this request stopped.'];
    if (r.status === 'UNRESOLVED') return ['Did the seller get it?', 'The reply was lost. The buyer cannot tell whether the order went through.', 'Keep $18 on hold. Check the original receipt without resending.'];
    const n = r.trace.at(-1).returnDays;
    return [r.reason === 'RECEIPT_FOUND' ? 'Mock receipt found' : 'The offer fits',
      'The ' + n + '-day offer meets the buyer’s ' + r.settings.minimum + '-day minimum. Both simulated approvals are present.',
      'One fictional order recorded. Payment and delivery remain unverified.'];
  }
  function display(r, note) {
    current = r;
    const [heading, reason, next] = r ? tell(r) : ['Check the day counts', 'Use whole days through 90. The buyer needs at least one day.', 'No simulation ran.'];
    show('status', r?.status || 'INCOMPLETE');
    el('output').dataset.state = el('status').textContent;
    show('glance', r ? r.status + ' · ' + heading + ' · ' + r.mockCalls + (r.mockCalls === 1 ? ' mock call' : ' mock calls') : 'Incomplete · Check the day counts');
    show('stage', r ? stages[r.stage] : 'Input');
    show('headline', heading); show('reason', reason); show('next', next);
    show('calls', r?.mockCalls ?? '—'); show('lookups', r?.mockLookups ?? '—');
    el('lookup').hidden = r?.status !== 'UNRESOLVED';
    el('save').disabled = !r;
    el('trace').replaceChildren();
    for (const step of r?.trace || []) {
      const li = document.createElement('li');
      li.textContent = stages[step.stage] + ' · ' + (step.returnDays === null ? 'return days missing' : step.returnDays + ' days') +
        (step.fits ? ' · Terms fit' : ' · Stopped here');
      el('trace').append(li);
    }
    show('raw', r ? JSON.stringify({ decision: r, fictionalOffers: TermsLab.sample(r.settings) }, null, 2) : 'No result');
    for (const b of buttons) {
      const p = { ...TermsLab.defaults, ...presets[b.dataset.example] };
      b.setAttribute('aria-pressed', String(!!r && Object.keys(p).every(k => r.settings[k] === p[k])));
    }
    savedState(note);
  }
  function fields() {
    const mode = el('mode').value;
    el('final').disabled = mode !== 'window';
    if (el('final').disabled) el('final').value = mode === 'missing' ? '' : el('original').value;
    el('timing').disabled = ['review','decline','lost'].includes(mode);
    return { minimum: el('minimum').valueAsNumber, original: el('original').valueAsNumber,
      final: mode === 'window' ? el('final').valueAsNumber : el('original').valueAsNumber,
      timing: el('timing').value, mode };
  }
  function edit() {
    const settings = fields();
    let r;
    try { r = TermsLab.run(settings); } catch { r = null; }
    display(r);
  }
  function set(x) {
    for (const k of Object.keys(TermsLab.defaults)) el(k).value = x[k];
    fields();
  }
  function start(x) { set({ ...TermsLab.defaults, ...x }); edit(); }
  for (const b of buttons) b.onclick = () => start(presets[b.dataset.example]);
  for (const k of Object.keys(TermsLab.defaults)) el(k).addEventListener('input', edit);
  el('reset').onclick = () => start({});
  el('lookup').onclick = () => {
    display(TermsLab.lookup(current), 'One mock lookup. Save to keep this updated result.');
    el('save').focus({ preventScroll: true });
  };
  el('save').onclick = () => {
    if (!current) return;
    try {
      localStorage.setItem(key, JSON.stringify(current));
      if (JSON.stringify(readSaved()) !== JSON.stringify(current)) throw Error();
      savedState('Saved on this device. Reopen after a reload.');
    } catch { savedState('Could not save. Use the offline exercise.'); }
  };
  el('open').onclick = () => {
    try {
      const r = readSaved();
      if (!r) throw Error();
      set(r.settings); display(r, 'Saved result · No new submission. Edit to run a fresh example.');
    } catch { display(null, 'Saved copy unavailable. No result reopened.'); }
  };
  el('clear').onclick = () => {
    try { localStorage.removeItem(key); savedState('Saved copy cleared. The displayed example stays here.'); }
    catch { savedState('Could not clear storage.'); }
  };
  start({});
  el('lab').hidden = false;
})();
