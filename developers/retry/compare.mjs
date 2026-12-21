// No external services or credentials. Both baselines are deliberately limited.
import {run} from './exercise.mjs';
import {makeExample} from './example.mjs';
const byOrder=await run(makeExample(false));
const byBuyer=await run(makeExample(true));
function score(r){
  if(r.decision&&r.effects)return 'pass';
  return r.decision?'wrong calls':r.effects?'wrong result':'both failed';
}
if(process.argv.includes('--json'))console.log(JSON.stringify({byOrder,byBuyer},null,2));
else {
  console.log('Two mock sessions per retry. No purchases.\n');
  console.log('Case'.padEnd(36),'Order ID'.padEnd(14),'Buyer request');
  for(const [i,r] of byOrder.rows.entries())
    console.log(r.name.padEnd(36),score(r).padEnd(14),score(byBuyer.rows[i]));
  console.log('\nCases with the right outcome and calls',byOrder.scores.both,'→',byBuyer.scores.both,'of',byBuyer.scenarios);
  console.log('Both toy handlers still miss conflicting billing, duplicate keys and an allowed billing alias.');
}
