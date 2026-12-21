import {run} from './exercise.mjs';
import {makeExample} from './example.mjs';
// Replace this with your disconnected mock handler. Read README.md first.
const checkout=makeExample(true);
const result=await run(checkout);
console.log(JSON.stringify(result,null,2));
if(result.scores.both!==result.scenarios)process.exitCode=2;
