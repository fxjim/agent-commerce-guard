'use strict'
// Local fictional observations only. No checkout access or action authority.
const fields = ['requests', 'charges', 'starts', 'completions', 'matchedResults',
  'raceCents', 'freshRequests', 'freshCharges', 'freshCompletions']
function assess(counts) {
  const result = (outcome, next, reason) => ({
    version: 2, advisoryOnly: true, authorizesAction: false, outcome, next, reason
  })
  const incomplete = reason => result('incomplete', 'collect_mock_evidence', reason)
  if (!counts || counts.twoPathMock !== true) {
    return result('out_of_scope', 'prepare_two_path_mock', 'need_disconnected_two_path_test')
  }
  if (fields.some(k => !Number.isSafeInteger(counts[k]) || counts[k] < 0)) {
    return incomplete('missing_or_invalid_count')
  }
  const c = counts
  if (c.completions > c.starts || c.matchedResults > c.completions ||
      c.matchedResults > c.charges || c.raceCents % 600 !== 0) {
    return incomplete('inconsistent_counts')
  }
  const repeat = fields.some(k => k !== 'raceCents' && c[k] > 1)
  if (repeat || c.raceCents > 1000) {
    return repeat ? result('gap', 'inspect_duplicate_counts', 'repeat')
                  : result('gap', 'inspect_shared_limit', 'overspend')
  }
  if (!c.matchedResults) {
    return result('unknown', 'hold_and_lookup_original', 'need_linked_payment_and_result')
  }
  if (c.raceCents !== 600 || fields.some(k => c[k] === 0)) return incomplete('check_missing_effect')
  return result('pass', 'retain_test_results', 'three_mock_checks_pass')
}

function selfTest() {
  const example = { twoPathMock: true, requests: 1, charges: 1, starts: 1,
    completions: 1, matchedResults: 1, raceCents: 600, freshRequests: 1,
    freshCharges: 1, freshCompletions: 1 }
  const checks = [
    ['one_result', {}, 'retain_test_results'],
    ['payment_only', { starts: 0, completions: 0, matchedResults: 0 }, 'hold_and_lookup_original'],
    ['repeat', { requests: 2 }, 'inspect_duplicate_counts'],
    ['overspend', { raceCents: 1200 }, 'inspect_shared_limit'],
    ['missing_count', { starts: null }, 'collect_mock_evidence'],
    ['single_path', { twoPathMock: false }, 'prepare_two_path_mock']
  ].map(([name, changes, expected]) => {
    const actual = assess({ ...example, ...changes })
    return { name, ok: actual.next === expected, expected, observed: actual.next }
  })
  const ok = checks.every(c => c.ok)
  return { version: 2, mode: 'fictional_self_test', ok, testedYourAgent: false,
    authorizesAction: false, next: ok ? 'run_disconnected_mock' : 'stop',
    example, checks }
}
module.exports = { assess, selfTest }
if (require.main === module) {
  const report = process.argv.length === 2 ? selfTest() : {
    version: 2, ok: false, next: 'stop', reason: 'no_arguments_allowed',
    authorizesAction: false
  }
  console.log(JSON.stringify(report))
  if (!report.ok) process.exitCode = 2
}
