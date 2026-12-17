// Compare independent purchase records. No execution, network, storage or consent inference.
const object = x => x !== null && typeof x === "object" && !Array.isArray(x);
const text = x => typeof x === "string" && x.length > 0 && x.trim() === x && !/^(?:unknown|unspecified|missing|n\/a|tbd|null|[?—-]+)$/i.test(x) && !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(x);
const money = x => typeof x === "number" && x >= 0 && Number.isSafeInteger(Math.round(x * 100)) && Math.round(x * 100) / 100 === x;
const parties = ["payee", "merchant", "recipient"];
const periods = ["frequency", "billingFrequency", "billingPeriod", "cadence", "billing"];
const strings = ["actor", "target", "account", "accountId", "sku", "product", "description", "notes", "kind", "network"];
const supplied = ["id", "action", ...parties, ...periods, "amountUsd", "amount", "currency", "budgetUsd", "quantity", "approved", ...strings];
const outcomes = ["allow", "review", "deny"];

export function reconcile(intended, received) {
  const issues = [], decisions = [], checks = [];
  const report = object(received) && Array.isArray(received.results);
  const actual = report ? received.results : received;
  const issue = (code, side, id, field, detail = {}) => issues.push({ code, side, id, field, ...detail });
  const rows = (list, side) => {
    const index = new Map();
    if (!Array.isArray(list) || !list.length) {
      issue("expected-nonempty-array", side, null, "list");
      return index;
    }
    list.forEach((row, i) => {
      const inReport = report && side === "received";
      const item = inReport ? row?.action : row;
      const id = text(item?.id) ? item.id : null;
      const problem = (code, field) => issue(code, side, id, field, { row: i + 1 });
      if (inReport) {
        const decision = row?.decision;
        decisions.push({ id: text(row?.id) ? row.id : null, decision: outcomes.includes(decision) ? decision : null });
        if (!outcomes.includes(decision)) problem("unknown-decision", "decision");
        if (!id || row?.id !== id) problem("report-id-conflict", "id");
        if (object(row)) for (const key of Object.keys(row)) {
          if (!["id","action","decision","severity","findings","reasons","requiredEvidence"].includes(key)) problem("unsupported-result-field", key);
        }
      }
      if (!object(item)) return problem("missing-action", "action");
      if (!id || id === "action-1") problem("missing-or-ambiguous-id", "id");
      if (id && index.has(id)) problem("duplicate-id", "id");
      for (const key of Object.keys(item)) {
        if (key === "raw" && inReport) {
          const derived = ["id","actor","action","command","target","description","notes","kind","network"].map(k => item[k]).filter(Boolean).join(" ");
          if (item.raw !== derived) problem("unexpected-policy-text", key);
        } else if (!supplied.includes(key)) problem("unsupported-field", key);
      }
      if (!text(item.action)) problem("missing-or-invalid", "action");
      function alias(keys, name) {
        const values = keys.filter(k => Object.hasOwn(item, k)).map(k => item[k]);
        if (!values.length || !values.every(text)) problem("missing-or-invalid", name);
        if (new Set(values).size > 1) problem("conflicting-labels", name);
        return values[0];
      }
      const merchant = alias(parties, "merchant"), frequency = alias(periods, "frequency");
      if (text(frequency) && !["once","monthly","weekly","yearly","daily","quarterly"].includes(frequency)) problem("unsupported-frequency","frequency");
      const usd = Object.hasOwn(item, "amountUsd");
      const amountUsd = usd ? item.amountUsd : item.amount;
      if (!money(amountUsd)) problem("missing-or-invalid", "amountUsd");
      if (Object.hasOwn(item, "amount") && item.amount !== amountUsd) problem("conflicting-amounts","amount");
      if ((!usd || Object.hasOwn(item,"currency")) && item.currency !== "USD") problem("expected-USD","currency");
      const terms = { action: item.action, merchant, amountUsd, frequency };
      for (const k of [...strings, "quantity", "budgetUsd", "approved"]) {
        if (!Object.hasOwn(item,k)) continue;
        const v = item[k];
        const ok = k === "quantity" ? Number.isSafeInteger(v) && v > 0 :
          k === "budgetUsd" ? money(v) : k === "approved" ? typeof v === "boolean" : text(v);
        if (!ok) problem("missing-or-invalid", k);
        terms[k] = v;
      }
      if (item.approved === false) problem("approval-false", "approved");
      if (id && !index.has(id)) index.set(id, terms);
    });
    return index;
  };
  const left = rows(intended, "intended"), right = rows(actual, "received");
  if (report) {
    for (const key of Object.keys(received)) if (!["summary","results"].includes(key)) issue("unsupported-report-field","received",null,key);
    for (const d of outcomes) {
      if (received.summary?.[d] !== decisions.filter(x => x.decision === d).length)
        issue("summary-conflict", "received", null, d);
    }
  }
  const missing = [...left.keys()].filter(k => !right.has(k));
  const extra = [...right.keys()].filter(k => !left.has(k));
  for (const id of missing) issue("missing-id", "received", id, "id");
  for (const id of extra) issue("extra-id", "received", id, "id");
  if (missing.length && extra.length) issue("possible-substitution","received",null,"id",{ missing, extra });
  for (const [id, wanted] of left) {
    const got = right.get(id);
    if (!got) continue;
    const changed = [];
    for (const k of new Set([...Object.keys(wanted),...Object.keys(got)])) {
      if (wanted[k] !== got[k]) {
        changed.push(k);
        issue("changed", "received", id, k, { intended: wanted[k] ?? null, received: got[k] ?? null });
      }
    }
    checks.push({ id, intended: wanted, received: got, changed });
  }
  const policy = !report ? "unassessed" : decisions.some(r => r.decision === "deny") ? "deny" :
    !decisions.length || decisions.some(r => !r.decision) ? "unknown" :
    decisions.some(r => r.decision === "review") ? "review" : "allow";
  const matched = !issues.some(x => x.code !== "approval-false");
  const status = issues.length || policy === "deny" || policy === "unknown" ? "stop" :
    policy === "review" ? "review" : "terms-only";
  return { status, matched, policy, decisions, issues, checks,
    limit: "Only supplied fields are compared. Verify authority separately. No payment, delivery or execution is established." };
}

// JSON.parse alone would silently keep the last repeated property.
export function readComparisonJSON(source) {
  const value = JSON.parse(source);
  const objects = [];
  for (const m of source.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}]/g)) {
    const token = m[0];
    if (token === "{") objects.push(new Set());
    else if (token === "}") objects.pop();
    else if (token.endsWith(":")) {
      const key = JSON.parse(token.slice(0, -1));
      const keys = objects.at(-1);
      if (keys.has(key)) throw new Error("Repeated JSON field. Resolve the duplicate first.");
      keys.add(key);
    }
  }
  return value;
}
