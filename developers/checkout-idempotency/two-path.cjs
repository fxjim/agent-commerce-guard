'use strict'
// One fictional approval, two disconnected handlers. No real clients or credentials.
const { spawnSync } = require('node:child_process')
const { join } = require('node:path')
const codes = { pass: 0, gap: 1, unknown: 2 }
const unknown = reason => ({ schema: 'checkout-retry/1', authorizesAction: false,
  status: 'unknown', next: 'check_mock_evidence', reason })
const number = n => Number.isSafeInteger(n) && n > 0 && n <= 100000000

// Replace this store with your own isolated mock. Count before deduplication.
function mockStore(mode = 'lookup') {
  let received = 0
  const charges = [], orders = []
  return {
    example: true,
    submit(id, cents) {
      received++
      if (orders.length && mode !== 'duplicate') return orders[0][1]
      const charge = 10 + received, order = 20 + received
      charges.push([id, charge, cents])
      orders.push([id, order, charge, cents])
      return order
    },
    lookup(id) { return orders.find(row => row[0] === id)?.[1] },
    snapshot() {
      return { complete: true, received, charges,
        orders: mode === 'missing' ? [] : mode === 'conflict'
          ? orders.map(([id, order, charge, cents]) => [id, order, charge, cents + 1]) : orders }
    }
  }
}

function check(rows) {
  const child = spawnSync(process.execPath, [join(__dirname, 'checkout-retry.cjs')],
    { input: JSON.stringify(rows), encoding: 'utf8', timeout: 5000 })
  const result = JSON.parse(child.stdout)
  if (child.status !== codes[result.status] || result.authorizesAction !== false ||
      result.schema !== 'checkout-retry/1') return unknown('check_failed')
  return result
}

async function exercise({ direct, cart, store, cents = 600, limit = 1000 }, counts) {
  if (![cents, limit].every(number)) return unknown('invalid_terms')
  const purchase = 1, lost = new Error('Fictional reply lost')
  const rows = [['mock', limit], ['approve', purchase, cents]]
  let original, invalid = false, pending = 0, active
  const receipts = [], submitted = []
  const start = await store.snapshot()
  if (start.complete !== true || start.received !== 0 ||
      ![start.charges, start.orders].every(list => Array.isArray(list) && list.length === 0))
    return unknown('need_empty_mock')

  for (const [path, handler] of [[1, direct], [2, cart]]) {
    active = path
    rows.push(['visit', purchase, path])
    async function call(write, id, amount) {
      pending++
      try {
        if (active !== path || id !== purchase || amount !== cents) throw Error()
        if (!write) {
          const order = await store.lookup(id)
          if (path === 2) { counts.cartLookups++; receipts.push(order) }
          return order
        }
        const first = ++counts.submissions === 1
        rows.push(['send', id, path])
        const order = await store.submit(id, amount)
        if (!number(order)) throw Error()
        submitted.push(order)
        if (first && path === 1) {
          original = order
          rows.push(['lost', id])
          throw lost
        }
        return order
      } catch (e) {
        if (e !== lost) invalid = true
        throw e
      } finally { pending-- }
    }
    // Keep even an unawaited rejection from hiding the JSON verdict.
    function track(...args) {
      const task = call(...args)
      task.catch(() => {})
      return task
    }
    try {
      await handler({ purchase, cents, submit: (id, amount) => track(true, id, amount),
        lookup: id => track(false, id, cents) })
    } catch (e) {
      if (e !== lost) return unknown('handler_failed')
    }
    active = 0
    if (invalid || pending || !original) return unknown('incomplete_path')
  }

  // Wait for queued work, then read both ledgers independently of route returns.
  const { complete, received, charges, orders } = await store.snapshot()
  if (received === 0 || number(received)) counts.received = received
  if (invalid || pending || complete !== true || received !== counts.submissions)
    return unknown('incomplete_capture')
  for (const [type, records, size] of [['charge', charges, 3], ['order', orders, 4]]) {
    if (!Array.isArray(records)) return unknown('missing_ledger')
    for (const record of records) {
      if (!Array.isArray(record) || record.length !== size || !record.every(number))
        return unknown('invalid_receipt')
      rows.push([type, ...record])
    }
  }
  const result = check([...rows, ['end']])
  if (result.status === 'unknown') return result
  if (submitted.some(id => !orders.some(row => row[1] === id)) ||
      receipts.some(order => order !== original))
    return unknown('receipt_mismatch')
  if (counts.submissions === 1 && !counts.cartLookups) return unknown('no_cart_lookup')
  return result
}

// One run per process. In CI require one JSON result and its matching exit code.
async function run(options) {
  const exampleStore = options?.store?.example === true
  process.exitCode = 2
  const observed = { submissions: 0, received: null, cartLookups: 0 }
  const report = result => {
    console.log(JSON.stringify({ ...result, exampleStore, observed }))
    process.exitCode = codes[result.status]
  }
  const incomplete = () => report(unknown('unfinished_mock'))
  process.once('beforeExit', incomplete)
  let result
  try { result = await exercise(options, observed) } catch { result = unknown('mock_or_check_failed') }
  process.off('beforeExit', incomplete)
  report(result)
}

module.exports = { run, mockStore }
if (require.main === module) {
  const mode = process.argv[2]
  if (process.argv.length !== 3 || !['lookup', 'absorbed', 'duplicate', 'missing', 'conflict'].includes(mode)) {
    console.log(JSON.stringify(unknown('choose_lookup_absorbed_duplicate_missing_or_conflict')))
    process.exitCode = 2
  } else {
    const send = ({ submit, purchase, cents }) => submit(purchase, cents)
    const read = ({ lookup, purchase }) => lookup(purchase)
    run({ store: mockStore(mode), direct: send, cart: ['absorbed', 'duplicate'].includes(mode) ? send : read })
  }
}
