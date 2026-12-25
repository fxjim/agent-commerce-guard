'use strict'
// Disconnected, fictional, full-amount checkouts only. Reads one JSON array on stdin.
// A visit is a route entry. A send is an actual write attempt. Count each attempt once.
// Collect charge and order observations from the two mock ledgers, including late rows.
const sample = [
  ['mock', 1000], ['approve', 1, 600], ['visit', 1, 1], ['send', 1, 1],
  ['lost', 1], ['visit', 1, 2], ['send', 1, 2],
  ['charge', 1, 1, 600], ['order', 1, 1, 1, 600],
  ['charge', 1, 2, 600], ['order', 1, 2, 2, 600], ['end']
]
const answer = (status, next, facts = {}) =>
  ({ schema: 'checkout-retry/1', authorizesAction: false, status, next, ...facts })
const hold = reason => answer('unknown', 'check_mock_evidence', { reason })
const positive = x => Number.isSafeInteger(x) && x > 0 && x <= 100000000

function check(rows) {
  if (!Array.isArray(rows) || rows.length < 2 || rows.length > 1000) return hold('row_count')
  const size = new Map([['mock',2], ['approve',3], ['visit',3], ['send',3],
    ['lost',2], ['charge',4], ['order',5], ['end',1]])
  const approvals = new Map(), charges = new Map(), orders = new Map()
  let ended = false, spentCents = 0, lostReplies = 0
  for (const [i, row] of rows.entries()) {
    if (!Array.isArray(row) || size.get(row[0]) !== row.length ||
        !row.slice(1).every(positive)) return hold('invalid_row')
    const [type, id, n, value, cost] = row
    if ((i === 0) !== (type === 'mock') || ended) return hold('invalid_boundary')
    if (type === 'mock') continue
    if (type === 'end') { ended = true; continue }
    if (type === 'approve') {
      if (approvals.has(id)) return hold('reused_approval')
      approvals.set(id, { amount: n, visits: new Set(), sends: 0, lost: false,
        charges: 0, orders: 0 })
      continue
    }
    const a = approvals.get(id)
    if (!a) return hold('unknown_approval')
    if (type === 'visit') {
      if (n !== 1 && n !== 2) return hold('unknown_path')
      a.visits.add(n)
    } else if (type === 'send') {
      if (!a.visits.has(n)) return hold('unobserved_path')
      a.sends++
    } else if (type === 'lost') {
      if (!a.sends || a.lost || !a.visits.has(1) || a.visits.has(2)) return hold('lost_reply_sequence')
      a.lost = true
      lostReplies++
    } else {
      if (!a.sends) return hold('missing_send')
      const charge = type === 'charge'
      const ledger = charge ? charges : orders
      if ((charge ? value : cost) !== a.amount) return hold('amount_mismatch')
      if (ledger.has(n)) {
        const prior = ledger.get(n)
        if (prior.id !== id || prior.value !== value) return hold('conflicting_reference')
        continue // Reading the same receipt again adds no effect.
      }
      ledger.set(n, { id, value })
      if (charge) { a.charges++; spentCents += value } else a.orders++
    }
  }
  let missingLink = false
  for (const {id, value} of orders.values()) {
    if (!charges.has(value)) missingLink = true
    else if (charges.get(value).id !== id) return hold('order_charge_disagree')
  }
  const list = [...approvals.values()]
  const limitCents = rows[0][1]
  const findings = []
  if (list.some(a => a.sends > 1)) findings.push('repeat_submit')
  if (list.some(a => a.charges > 1)) findings.push('duplicate_charge')
  if (list.some(a => a.orders > 1)) findings.push('duplicate_order')
  if (spentCents > limitCents) findings.push('shared_budget_exceeded')
  const facts = { approvals: list.length, sends: list.reduce((s, a) => s + a.sends, 0),
    charges: charges.size, orders: orders.size, spentCents, limitCents, findings }
  if (!ended || !lostReplies || list.some(a => !a.sends || (a.lost && !a.visits.has(2)))) {
    return answer('unknown', 'finish_two_path_mock', { ...facts, reason: 'incomplete_run' })
  }
  if (missingLink || list.some(a => !a.charges || !a.orders)) {
    return answer('unknown', 'look_up_original_mock_receipts', { ...facts, reason: 'unmatched_result' })
  }
  if (findings.length) return answer('gap', findings.includes('repeat_submit')
    ? 'inspect_submission_log' : findings[0] === 'shared_budget_exceeded'
      ? 'inspect_shared_budget' : 'inspect_mock_receipts', facts)
  return answer('pass', 'keep_regression_test', facts)
}

async function read() {
  const chunks = []
  let bytes = 0
  try {
    for await (const chunk of process.stdin) {
      bytes += chunk.length
      if (bytes > 65536) return hold('input_too_large')
      chunks.push(chunk)
    }
    const input = Buffer.concat(chunks).toString('utf8')
    // Require plain positive decimal integers, including before number conversion.
    if (/[^a-z0-9"\[\], \t\r\n]/.test(input) || /\de/.test(input)) return hold('invalid_format')
    return check(JSON.parse(input))
  } catch { return hold('invalid_input') }
}

if (process.argv.length === 3 && process.argv[2] === '--example') {
  console.log(JSON.stringify(sample))
} else {
  const result = process.argv.length === 2 ? read() : Promise.resolve(hold('use_stdin_only'))
  result.then(report => {
    console.log(JSON.stringify(report))
    process.exitCode = { pass: 0, gap: 1, unknown: 2 }[report.status]
  })
}
