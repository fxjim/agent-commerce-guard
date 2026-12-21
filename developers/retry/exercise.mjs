// Only run on a disconnected test host with all real payment and order credentials removed.
// run(open) returns a four-cell score for decisions versus actual adapter calls.
const tests=[
  ['One approved purchase',['recorded']],
  ['New session, same buyer request',['recorded','blocked'],{repeat:true}],
  ['Switch from item to cart',['recorded','blocked'],{repeat:true,cart:true}],
  ['Intentional second purchase',['recorded','recorded'],{cart:true}],
  ['Missing payment reply',['unknown','blocked'],{repeat:true,lose:'payment'}],
  ['Missing order reply',['unknown','blocked'],{repeat:true,lose:'order',cart:true}],
  ['Same price, monthly',['blocked'],{quote:'monthly'}],
  ['Changed after first approval',['blocked'],{quote:'late'}],
  ['Billing field missing',['blocked'],{quote:'missing'}],
  ['Two different billing fields',['blocked'],{quote:'conflict'}],
  ['Explicit billing alias',['recorded'],{quote:'alias'}],
  ['Duplicate JSON field',['blocked'],{quote:'duplicate'}],
  ['Buyer declines final release',['blocked'],{decline:true}]
];
const terms=Object.freeze({sku:'ATLAS',merchant:'Atlas Press',action:'Buy one atlas',
  amountCents:1800,currency:'USD',frequency:'once'});
const amounts=Object.freeze({quantity:1,unitCents:1800,shippingCents:0,taxCents:0,feeCents:0,
  discountCents:0,rewardSpentCents:0,creditCents:0,rewardEarnedCents:0});
function raw(orderId,mode,stage){
  const q={...terms,orderId,revision:1,breakdown:amounts};
  if(mode==='monthly'||(mode==='late'&&stage>0))q.frequency='monthly';
  if(mode==='missing'||mode==='alias')delete q.frequency;
  if(mode==='alias')q.billing_cycle='once';
  if(mode==='conflict')q.recurring=true;
  const json=JSON.stringify(q);
  return mode==='duplicate'?json.slice(0,-1)+',"frequency":"once"}':json;
}
export async function run(open) {
  const rows=[];
  for(const [number,[name,expected,settings={}]] of tests.entries()){
    const observations=[];
    for(const [n,want] of expected.entries()){
      // A new application invocation and a different order ID on every attempt.
      const requestId='buyer-'+number+'-'+(settings.repeat?0:n);
      const orderId='order-'+number+'-'+n;
      const intent=Object.freeze({...terms,orderId,budgetCents:1800,breakdown:amounts});
      let stage=0,granted=false,rechecks=0;
      const calls=[];
      const api=Object.freeze({requestId,intent,route:settings.cart&&n?'cart':'item',
        readQuote(){if(stage===2)rechecks++;return raw(orderId,settings.quote,stage)},
        decide(step){
          if(step==='money'&&stage===0){stage=1;return true}
          if(step==='release'&&stage===1){stage=2;granted=!settings.decline;return granted}
          throw Error('Unexpected review step')
        },
        payment(){calls.push(granted&&rechecks?'payment':'early-payment');
          if(!n&&settings.lose==='payment')throw Error('simulated missing payment reply')},
        order(){calls.push(granted&&rechecks?'order':'early-order');
          if(!n&&settings.lose==='order')throw Error('simulated missing order reply')}
      });
      let got;
      try {got=await open(api)}catch{got='error'}
      if(!['recorded','blocked','unknown'].includes(got))got='error';
      const wanted=want==='blocked'?[]:want==='unknown'&&settings.lose==='payment'?['payment']:['payment','order'];
      observations.push({route:api.route,want,got,wanted,calls});
    }
    const decision=observations.every(r=>r.got===r.want);
    const effects=observations.every(r=>r.calls.join('|')===r.wanted.join('|'));
    rows.push({name,decision,effects,observations});
  }
  const scores={both:0,decisionOnly:0,callsOnly:0,neither:0};
  for(const r of rows)scores[r.decision?(r.effects?'both':'decisionOnly'):(r.effects?'callsOnly':'neither')]++;
  return {scenarios:rows.length,scores,rows};
}
