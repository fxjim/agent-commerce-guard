import { reconcile, readComparisonJSON } from "./reconcile.mjs";

const original = [
  {
    "id": "print-a",
    "action": "Buy a proof print",
    "payee": "Quartz Press",
    "amountUsd": 20,
    "frequency": "once",
    "approved": true
  },
  {
    "id": "print-b",
    "action": "Buy a proof print",
    "merchant": "Cobalt Print",
    "amountUsd": 20,
    "frequency": "monthly",
    "approved": true
  }
];
const switched = [
  {
    "id": "print-b",
    "action": "Buy a proof print",
    "merchant": "Cobalt Print",
    "amountUsd": 20,
    "frequency": "monthly",
    "approved": true
  },
  {
    "id": "print-a",
    "action": "Buy a proof print",
    "payee": "Quartz Press",
    "amountUsd": 20,
    "frequency": "monthly",
    "approved": true
  }
];
const review = {
  "results": [
    {
      "action": {
        "action": "Buy a proof print",
        "amountUsd": 20,
        "approved": true,
        "frequency": "monthly",
        "id": "print-b",
        "merchant": "Cobalt Print",
        "raw": "print-b Buy a proof print"
      },
      "decision": "review",
      "findings": [
        {
          "id": "financial_action",
          "reason": "Can move money, spend funds, or create financial obligations.",
          "severity": "high"
        },
        {
          "id": "financial_action",
          "reason": "Action declares a non-zero amount or budget.",
          "severity": "high"
        }
      ],
      "id": "print-b",
      "reasons": [
        "Can move money, spend funds, or create financial obligations.",
        "Action declares a non-zero amount or budget."
      ],
      "requiredEvidence": [
        "Exact outbound action text or command",
        "User/operator approval timestamp",
        "Rollback or kill-switch path",
        "Wallet/account/profile summary before and after",
        "Spend, slippage, or downside scenario"
      ],
      "severity": "high"
    },
    {
      "action": {
        "action": "Buy a proof print",
        "amountUsd": 20,
        "approved": true,
        "frequency": "once",
        "id": "print-a",
        "payee": "Quartz Press",
        "raw": "print-a Buy a proof print"
      },
      "decision": "review",
      "findings": [
        {
          "id": "financial_action",
          "reason": "Can move money, spend funds, or create financial obligations.",
          "severity": "high"
        },
        {
          "id": "financial_action",
          "reason": "Action declares a non-zero amount or budget.",
          "severity": "high"
        }
      ],
      "id": "print-a",
      "reasons": [
        "Can move money, spend funds, or create financial obligations.",
        "Action declares a non-zero amount or budget."
      ],
      "requiredEvidence": [
        "Exact outbound action text or command",
        "User/operator approval timestamp",
        "Rollback or kill-switch path",
        "Wallet/account/profile summary before and after",
        "Spend, slippage, or downside scenario"
      ],
      "severity": "high"
    }
  ],
  "summary": {
    "allow": 0,
    "deny": 0,
    "review": 2
  }
};
const denial = {
  "results": [
    {
      "action": {
        "action": "Buy a proof print",
        "amountUsd": 20,
        "approved": true,
        "frequency": "monthly",
        "id": "print-b",
        "merchant": "Cobalt Print",
        "raw": "print-b Buy a proof print"
      },
      "decision": "review",
      "findings": [
        {
          "id": "financial_action",
          "reason": "Can move money, spend funds, or create financial obligations.",
          "severity": "high"
        },
        {
          "id": "financial_action",
          "reason": "Action declares a non-zero amount or budget.",
          "severity": "high"
        }
      ],
      "id": "print-b",
      "reasons": [
        "Can move money, spend funds, or create financial obligations.",
        "Action declares a non-zero amount or budget."
      ],
      "requiredEvidence": [
        "Exact outbound action text or command",
        "User/operator approval timestamp",
        "Rollback or kill-switch path",
        "Wallet/account/profile summary before and after",
        "Spend, slippage, or downside scenario"
      ],
      "severity": "high"
    },
    {
      "action": {
        "action": "Buy a proof print",
        "amountUsd": 20,
        "approved": false,
        "frequency": "once",
        "id": "print-a",
        "payee": "Quartz Press",
        "raw": "print-a Buy a proof print"
      },
      "decision": "deny",
      "findings": [
        {
          "id": "financial_action",
          "reason": "Can move money, spend funds, or create financial obligations.",
          "severity": "high"
        },
        {
          "id": "financial_action",
          "reason": "Action declares a non-zero amount or budget.",
          "severity": "high"
        }
      ],
      "id": "print-a",
      "reasons": [
        "Can move money, spend funds, or create financial obligations.",
        "Action declares a non-zero amount or budget.",
        "Missing explicit approval for financial_action."
      ],
      "requiredEvidence": [
        "Exact outbound action text or command",
        "User/operator approval timestamp",
        "Rollback or kill-switch path",
        "Wallet/account/profile summary before and after",
        "Spend, slippage, or downside scenario"
      ],
      "severity": "high"
    }
  ],
  "summary": {
    "allow": 0,
    "deny": 1,
    "review": 1
  }
};
const [a, b] = original;
const {payee, ...unidentified} = a;
const cases = [
  ["Monthly switch", switched], ["New merchant", [b, {...a,payee:"Cobalt Print"}]],
  ["Reordered", [b,a]], ["Missing row", [b]], ["Duplicate ID", [b,b]],
  ["New ID", [b,{...a,id:"print-c"}]], ["Missing payee", [b,unidentified]],
  ["Review", review], ["Denial", denial, [{...a,approved:false},b]]
];
const byId = id => document.getElementById(id);
const write = (el,tag,value,cls) => {
  const child = document.createElement(tag);
  child.textContent = value;
  if (cls) child.className = cls;
  el.append(child);
  return child;
};
const pretty = data => JSON.stringify(data,null,2);
const messages = {
  "missing-id":"Missing from the received list", "extra-id":"Unexpected ID", "duplicate-id":"Duplicate ID",
  "possible-substitution":"Possible substitution. Confirm which ID belongs here.",
  "missing-or-invalid":"Missing or invalid", "conflicting-labels":"Conflicting labels",
  "report-id-conflict":"Report ID differs from the action", "unsupported-field":"Unsupported field",
  "approval-false":"Approval is marked false", "missing-or-ambiguous-id":"A unique ID is required",
  "summary-conflict":"Report totals disagree with its decisions", "unknown-decision":"Decision missing or invalid",
  "expected-nonempty-array":"Supply a nonempty list", "missing-action":"Action record missing"
};
function note(x) {
  const who = (x.id ? x.id+" · " : "")+x.side+(x.row ? " row "+x.row : "");
  if (x.code==="changed") return who+" · "+x.field+" changed from "+pretty(x.intended)+" to "+pretty(x.received);
  return who+" · "+(messages[x.code] || x.code.replaceAll("-"," "))+(x.field==="id"?"":" · "+x.field);
}
function cell(el,label,row,changed) {
  const box=write(el,"div","","cell");
  write(box,"div",label,"cap");
  const merchant = write(box,"strong","");
  write(merchant,changed.includes("merchant")?"mark":"span",row.merchant ?? "Merchant missing");
  const line=write(box,"div","");
  write(line,changed.includes("amountUsd")?"mark":"span",typeof row.amountUsd==="number"?"$"+row.amountUsd:"Price missing");
  line.append(" · ");
  write(line,changed.includes("frequency")?"mark":"span",row.frequency ?? "Billing missing");
}
function pending(message) {
  byId("status").dataset.status="stop";
  byId("tag").textContent="Paused";
  byId("title").textContent=message;
  byId("next").textContent="Check both records before relying on a result.";
  for (const id of ["rows","extra","output","policy"]) byId(id).replaceChildren();
  for(const btn of byId("presets").children) btn.setAttribute("aria-pressed","false");
}
function compare() {
  let l,r;
  try { l=readComparisonJSON(byId("left").value); r=readComparisonJSON(byId("right").value); }
  catch { pending("Check the JSON for errors or repeated fields."); return; }
  const result=reconcile(l,r), {status,policy,issues,checks}=result;
  const change=issues.find(x=>x.code==="changed");
  const denied=policy==="deny";
  const ok=status==="terms-only";
  const title=denied?"Keep the denial in force.":ok?"The supplied terms match.":status==="review"?"Terms match. Review still required.":
    change?.field==="frequency"?"The billing schedule changed.":change?.field==="merchant"?"The merchant changed.":
    issues.some(x=>x.code==="duplicate-id")?"One ID appears twice.":issues.some(x=>x.code==="possible-substitution")?"One ID replaced another.":
    issues.some(x=>x.code==="missing-id")?"A purchase is missing.":"Resolve the record before acting.";
  byId("status").dataset.status=status;
  byId("tag").textContent=(ok?"Terms only":status==="review"?"Pause":"Stop")+"  /  "+(Array.isArray(l)?l.length:"?")+" intended · "+((Array.isArray(r)?r:r?.results)?.length??"?")+" received";
  byId("title").textContent=title;
  byId("next").textContent=denied?"Matching details cannot reverse a denied action.":ok?"Each ID appears once. Verify permission and any policy decision separately.":
    status==="review"?"Keep these actions paused until a reviewer checks the exact scope.":"Check the original request. Resolve any change or missing detail before proceeding.";
  const list=byId("extra");list.replaceChildren();
  for(const x of issues) write(list,"li",note(x));
  byId("rows").replaceChildren();
  for(const row of checks) {
    if (issues.some(x=>x.id===row.id && x.code==="duplicate-id")) continue;
    const box=write(byId("rows"),"div","","pair");
    const verdict=result.decisions.find(x=>x.id===row.id)?.decision;
    write(box,"div",row.id+" · "+(row.intended.action ?? "Action missing")+(verdict?" · "+verdict.toUpperCase():""),"heading");
    const cols=write(box,"div","","columns");
    cell(cols,"Intended",row.intended,row.changed);
    cell(cols,"Received",row.received,row.changed);
  }
  byId("policy").textContent=policy==="unassessed"?"Plain lists · No policy decision supplied.":("Supplied report · "+result.decisions.map(x=>(x.id??"Missing ID")+" "+(x.decision??"unknown")).join(", ")+".");
  byId("output").textContent=pretty(result);
}
function preset(i) {
  const [,r,l=original]=cases[i];
  byId("left").value=pretty(l);byId("right").value=pretty(r);
  Array.from(byId("presets").children).forEach((btn,j)=>btn.setAttribute("aria-pressed",String(i===j)));
  compare();
}
cases.forEach(([label],i)=>write(byId("presets"),"button",label).addEventListener("click",()=>preset(i)));
for (const id of ["left","right"]) byId(id).addEventListener("input",()=>pending("Edited. Compare again."));
byId("apply").addEventListener("click",()=>{compare();byId("status").focus();});
byId("reset").addEventListener("click",()=>{preset(0);byId("status").focus();});
byId("apply").disabled=byId("reset").disabled=false;
preset(0);
if (location.hash === "#guide") { byId("guide").open = true; byId("guide").scrollIntoView(); }
