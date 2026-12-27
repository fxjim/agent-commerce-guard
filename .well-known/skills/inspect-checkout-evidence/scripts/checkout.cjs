'use strict'
// One local, read-only diagnostic for fictional checkout evidence. Node 22.16+.
// Begin original public checkout-retry.cjs checker, PR14, f38cd73cdfa8.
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

// End original checker.
const schema = 'checkout-evidence/1'
const code = { pass: 0, gap: 1, unknown: 2 }
const fields = ['version','source','events','intake','charges','orders','receipts','closed']
const same = (a,b) => a.length === b.length && a.every((v,i) => v === b[i])
const size = (row,n) => Array.isArray(row) && row.length === n && row.every(positive)
const examples = ['lookup','absorbed','duplicate','missing','omitted','conflict','separate','limit']
const failure = reason => ({ schema, mode:'input', source:'unverified', authorizesAction:false,
  status:'unknown', next:'check_mock_evidence', reason, findings:[] })

// Never load a path, execute an input, or reflect arbitrary strings in a result.
function assess(text, mode='input') {
  if (typeof text !== 'string' || !text.length || Buffer.byteLength(text)>65536)
    return failure('need_small_json')
  // Flat envelope with literal keys, simple labels and unsigned decimal integers.
  if (/[^a-z0-9_",:{}\[\] \r\n\t]/.test(text) || /\de/.test(text) ||
      (text.match(/:/g)||[]).length!==fields.length) return failure('invalid_format')
  let v
  try { v=JSON.parse(text) } catch { return failure('invalid_json') }
  if (!v || v.version!==1 || !fields.every(k=>Object.hasOwn(v,k)) ||
      !['example','mock'].includes(v.source)) return failure('need_complete_envelope')
  const {events,intake,charges,orders,receipts,closed}=v
  const sources=[intake,charges,orders,receipts]
  if (!Array.isArray(events) || events.length>1000 ||
      !sources.every((list,i)=>Array.isArray(list) && list.length<=1000 &&
        list.every(row=>size(row,[3,3,4,5][i])))) return failure('invalid_records')
  const out={schema,mode,source:v.source,authorizesAction:false,findings:[]}
  const stop=reason=>({...out,status:'unknown',next:'check_mock_evidence',reason})
  const rows=[], attempts=new Map(), byId=new Map(), visits=new Map(), lost=new Map(), reads=[]
  let ended=false
  for (const [index,r] of events.entries()) {
    if (!Array.isArray(r) || typeof r[0]!=='string' || !r.slice(1).every(positive) ||
        ended || (index===0)!==(r[0]==='mock')) return stop('event_sequence')
    const [type,id,path,n]=r
    if (type==='mock' && r.length===2) { rows.push(r);continue }
    if (type==='end' && r.length===1) { ended=true;continue }
    if (type==='approve' && r.length===3 && !byId.has(id)) {
      byId.set(id,path);rows.push(r);continue
    }
    if (!byId.has(id)) return stop('need_distinct_approvals')
    if (type==='visit' && r.length===3 && [1,2].includes(path)) {
      if (path===1 && lost.has(id)) return stop('return_to_original_path')
      visits.set(id,path);rows.push(r)
    } else if (type==='send' && r.length===4 && visits.get(id)===path && !attempts.has(n)) {
      attempts.set(n,[id,path,n]);rows.push(r.slice(0,3))
    } else if (type==='lost' && r.length===3 && visits.get(id)===1 && !lost.has(id)) {
      lost.set(id,path);rows.push(['lost',id])
    } else if (type==='lookup' && r.length===3 && lost.has(id) && visits.get(id)===2) {
      reads.push([id,path])
    } else return stop('event_sequence')
  }
  const distinct = list => new Set(list.map(row=>row[1])).size
  out.observed={sends:attempts.size,received:intake.length,charges:distinct(charges),
    orders:distinct(orders),receipts:new Set(receipts.map(r=>r[2])).size,lookups:reads.length}
  rows.push(...charges.map(r=>['charge',...r]), ...orders.map(r=>['order',...r]))
  if (ended) rows.push(['end'])
  const core=check(rows)
  out.findings=core.findings||[]
  if (core.spentCents!==undefined) {
    out.observed.spentCents=core.spentCents
    out.observed.limitCents=core.limitCents
  }
  const seen=new Set()
  for (const row of intake) {
    if (seen.has(row[2]) || !same(row,attempts.get(row[2])||[])) return stop('attempts_disagree')
    seen.add(row[2])
  }
  if (seen.size!==attempts.size) return stop('attempts_disagree')
  if (!Array.isArray(closed) || !same(closed,sources.map(s=>s.length))) return stop('source_not_closed')
  if (core.status==='unknown') return {...stop(core.reason),next:core.next}
  const order=new Map(orders.map(r=>[r[1],r]))
  const matched=new Set()
  for (const [id,p,o,c,amount] of receipts) {
    if (visits.get(id)!==p || !same([id,o,c,amount],order.get(o)||[])) return stop('receipt_conflict')
    matched.add(id)
  }
  for (const [id,o] of lost) {
    if (order.get(o)?.[0]!==id) return stop('original_disagrees')
    if (!reads.some(r=>r[0]===id) && !intake.some(r=>r[0]===id && r[1]===2))
      return stop('need_second_path_result')
  }
  if (reads.some(([id,o])=>lost.get(id)!==o || !receipts.some(r=>r[0]===id && r[2]===o)))
    return stop('lookup_unconfirmed')
  if (matched.size!==byId.size) return stop('receipt_unconfirmed')
  return {...out,status:core.status,next:core.next}
}

// Trusted developer code calls this in its disconnected test. The tool only accepts data.
function recorder(limit) {
  const events=[['mock',limit]]
  let done=false
  function note(...row) {
    if (done) throw Error('capture_closed')
    events.push(row)
  }
  return {note,finish(snapshot,source='mock') {
    note('end');done=true
    const {intake,charges,orders,receipts,closed}=snapshot
    return JSON.stringify({version:1,source,events,intake,charges,orders,receipts,closed})
  }}
}

function fixture(name) {
  const {note,finish}=recorder(name==='separate'?1200:1000)
  const intake=[],charges=[],orders=[],receipts=[]
  let next=0
  function submit(id,p) {
    const ref=++next
    if (name!=='omitted'||p===1) note('send',id,p,ref)
    intake.push([id,p,ref])
    const prior=orders.find(r=>r[0]===id)
    if (prior && name!=='duplicate') return prior
    const issued=[id,200+ref,100+ref,600]
    charges.push([id,issued[2],issued[3]])
    orders.push(issued)
    return issued
  }
  note('approve',1,600);note('visit',1,1)
  const original=submit(1,1)
  note('lost',1,original[1]);note('visit',1,2)
  function accept([id,o,c,n]) { receipts.push([id,2,o,c,n]) }
  if (['absorbed','duplicate','omitted'].includes(name)) accept(submit(1,2))
  else {
    const result=orders.find(r=>r[0]===1)
    note('lookup',1,result[1])
    if (name!=='missing') accept(result)
  }
  if (name==='conflict') receipts[0][3]++
  if (name==='limit'||name==='separate') {
    note('approve',2,600);note('visit',2,2);accept(submit(2,2))
  }
  return finish({intake,charges,orders,receipts,
    closed:[intake.length,charges.length,orders.length,receipts.length]},'example')
}

const tool={
  name:'inspect_checkout_evidence',
  description:'Check an emitted fictional checkout log after a lost reply and second route. Compare actual sends with independent intake, charges, orders, returned receipts and a shared limit. Use evidence (unaltered JSON text from the disconnected test) OR example (built-in demonstration only). Never reconstruct from prose. No commands, files, network or permissions.',
  annotations:{title:'Check a disconnected checkout',readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false},
  inputSchema:{type:'object',additionalProperties:false,properties:{
    evidence:{type:'string',maxLength:65536,description:'One intact mock export. Fields version 1, source mock or example, events, intake, charges, orders, receipts and closed. Preserve original JSON text.'},
    example:{type:'string',enum:examples,description:'Run a named fictional example only.'}
  },oneOf:[{required:['evidence']},{required:['example']}]},
  outputSchema:{type:'object',required:['schema','mode','source','authorizesAction','status','findings','next'],
    properties:{schema:{const:schema},mode:{enum:['input','example']},source:{enum:['example','mock','unverified']},
      authorizesAction:{const:false},status:{enum:['pass','gap','unknown']},findings:{type:'array',items:{type:'string'}},
      next:{type:'string'},reason:{type:'string'},observed:{type:'object'}}}
}
const print = obj => process.stdout.write(JSON.stringify(obj)+'\n')
// Only the trusted launcher selects a path. Snapshot acquisition finishes
// before stdin is observed. The protocol keeps just the serialized verdict.
function bind(path) {
  const fail = reason => ({...failure(reason),mode:'bound',snapshotSha256:null,next:'restart_with_closed_export'})
  if (typeof path!=='string' || !require('node:path').isAbsolute(path))
    return fail('need_absolute_path')
  const fs=require('node:fs')
  const { O_RDONLY,O_NOFOLLOW,O_NONBLOCK }=fs.constants
  if (!O_NOFOLLOW || !O_NONBLOCK) return fail('file_checks_unavailable')
  const options={bigint:true}
  let bytes
  try {
    const first=fs.lstatSync(path,options)
    if (!first.isFile()) return fail('need_regular_file')
    if (first.size<=0n || first.size>65536n) return fail('snapshot_size')
    const sameFile = stat => stat.isFile() &&
      ['dev','ino','size','mode','nlink','mtimeNs','ctimeNs','birthtimeNs'].every(k=>stat[k]===first[k])
    const fd=fs.openSync(path,O_RDONLY|O_NOFOLLOW|O_NONBLOCK)
    try {
      if (!sameFile(fs.fstatSync(fd,options))) return fail('snapshot_changed')
      const size=Number(first.size)
      const buffer=Buffer.alloc(size+1)
      const n=fs.readSync(fd,buffer,0,buffer.length,0)
      if (n!==size || !sameFile(fs.fstatSync(fd,options)) || !sameFile(fs.lstatSync(path,options)))
        return fail('snapshot_changed')
      bytes=buffer.subarray(0,n)
    } finally { fs.closeSync(fd) }
  } catch { return fail('snapshot_unavailable') }
  const snapshotSha256=require('node:crypto').createHash('sha256').update(bytes).digest('hex')
  const report=assess(bytes.toString('utf8'),'bound')
  return {...report,mode:'bound',snapshotSha256}
}

const boundTool={
  name:'inspect_bound_checkout',
  description:'Check the operator-selected disconnected checkout snapshot for repeat sends, duplicate charges, missing receipts or shared limit overruns after a lost reply. Call with no arguments. Returns aggregate evidence and a fingerprint only. Unknown means inconclusive. A new snapshot requires a host restart. No action authority.',
  annotations:{...tool.annotations,title:'Check the selected mock checkout'},
  inputSchema:{type:'object',properties:{},additionalProperties:false},
  outputSchema:{...tool.outputSchema,required:[...tool.outputSchema.required,'snapshotSha256'],
    properties:{...tool.outputSchema.properties,mode:{const:'bound'},
      snapshotSha256:{anyOf:[{type:'string',pattern:'^[a-f0-9]{64}$'},{type:'null'}]}}}
}
function serve(boundText) {
  const offered=boundText===undefined?tool:boundTool
  let initialized=false,ready=false
  const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
  function error(id,code,message) { print({jsonrpc:'2.0',id,error:{code,message}}) }
  function message(line) {
    let req
    try { req=JSON.parse(line) } catch { return error(null,-32700,'Invalid JSON') }
    if (!req||req.jsonrpc!=='2.0'||typeof req.method!=='string') return error(null,-32600,'Invalid request')
    const {method,id,params:p}=req
    if (id===undefined) {
      if (method==='notifications/initialized' && initialized) ready=true
      return
    }
    if (!Number.isSafeInteger(id) && typeof id!=='string') return error(null,-32600,'Invalid request')
    const reply = result=>print({jsonrpc:'2.0',id,result})
    if (method==='ping') return reply({})
    if (method==='initialize'&&!initialized&&typeof p?.protocolVersion==='string') {
      initialized=true
      return reply({protocolVersion:versions.includes(p.protocolVersion)?p.protocolVersion:versions[0],
        capabilities:{tools:{}},serverInfo:{name:'checkout-evidence',version:offered===boundTool?'1.1.0':'1.0.0'}})
    }
    if (!ready) return error(id,-32600,'Initialize first')
    if (method==='tools/list') return reply({tools:[offered]})
    if (method!=='tools/call') return error(id,-32601,'Method unavailable')
    const args=p?.arguments
    if (offered===boundTool) {
      if (p?.name!==boundTool.name ||
          !Object.keys(p).every(k=>['name','arguments','_meta'].includes(k)) ||
          (args!==undefined && (!args || typeof args!=='object' || Array.isArray(args) || Object.keys(args).length)))
        return error(id,-32602,'Use the bound tool with no arguments')
      return reply({content:[{type:'text',text:boundText}],structuredContent:JSON.parse(boundText),isError:false})
    }
    if (p?.name!==tool.name||!args||Object.keys(args).length!==1 ||
        !(typeof args.evidence==='string'||examples.includes(args.example))) return error(id,-32602,'Choose one input')
    const result=Object.hasOwn(args,'evidence')?assess(args.evidence):assess(fixture(args.example),'example')
    return reply({content:[{type:'text',text:JSON.stringify(result)}],structuredContent:result,isError:false})
  }
  let line='',skip=false
  process.stdin.setEncoding('utf8')
  process.stdin.on('data',part=>{
    const list=part.split('\n')
    for (const [i,s] of list.entries()) {
      if (i) {
        if (skip) error(null,-32600,'Frame too large')
        else if (line.trim()) message(line)
        line='';skip=false
      }
      if (!skip && line.length+s.length<=524288) line+=s
      else skip=true
    }
  })
}
async function main(args) {
  if (args.length===2 && args[0]==='--bound') return serve(JSON.stringify(bind(args[1])))
  if (args.length===1 && args[0]==='--stdio') return serve()
  let result
  if (!args.length) {
    let input=''
    process.stdin.setEncoding('utf8')
    for await (const chunk of process.stdin) {
      input+=chunk
      if (input.length>65536) break
    }
    result=assess(input)
  } else if (args.length===2 && examples.includes(args[1]) && ['--example','--emit'].includes(args[0])) {
    const data=fixture(args[1])
    if (args[0]==='--emit') return process.stdout.write(data+'\n')
    result=assess(data,'example')
  } else result=failure('use_stdin_or_named_example')
  process.exitCode=code[result.status]
  print(result)
}
module.exports={recorder,assess}
if (require.main===module) main(process.argv.slice(2)).catch(()=>{
  process.exitCode=2;print(failure('read_failed'))
})
