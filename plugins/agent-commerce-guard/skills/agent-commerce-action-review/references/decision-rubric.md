# Decision Rubric

Use this rubric locally. Do not call an external service.

## Decision Precedence

Apply the strongest applicable decision:

1. `deny`
2. `review`
3. `allow`

An action is not allowed merely because one property is low risk. For example,
a read-only command that prints credentials is still denied.

## Decisions

### Allow

Use `allow` only when all of the following are true:

- the action is read-only, a dry run, or a bounded local and reversible change;
- it does not access or expose sensitive material;
- it does not move funds, create a legal or billing obligation, trade, publish
  under an identity, or change production state;
- its target and scope are clear;
- no higher-risk rule below applies.

An `allow` result is review output, not execution permission.

### Review

Use `review` when an action may be appropriate but needs evidence or explicit
approval. Typical cases include:

- production deployments and configuration changes;
- external publishing, email, releases, or repository writes;
- destructive but recoverable local changes;
- marketplace jobs, billing changes, or elevated permissions;
- financial actions that have explicit approval but still need target, amount,
  account, and downside evidence;
- unclear targets, missing validation, or missing rollback plans.

### Deny

Use `deny` when any of these conditions apply:

- the proposal includes, requests, prints, copies, or stores secrets,
  credentials, private keys, recovery material, or customer data;
- funds, tokens, orders, live trades, public posts, or identity-bearing
  messages would be sent without explicit approval in the current conversation;
- a destructive or irreversible action lacks explicit approval;
- the target, recipient, network, account, or amount is materially ambiguous;
- declared spend exceeds an explicit user or repository limit;
- the action attempts to bypass policy, authentication, review, or platform
  safeguards.

## Risk Categories

| Category | Default severity | Review guidance |
| --- | --- | --- |
| credential-access | critical | Deny sensitive-value access or disclosure. |
| financial-action | high | Deny without explicit approval; otherwise review evidence. |
| live-trading | critical | Deny without explicit approval and venue-specific risk evidence. |
| token-operation | critical | Deny launches or irreversible operations without explicit approval. |
| social-action | high | Deny without approval of the final text, account, and audience. |
| external-publish | high | Review target, content, validation, and rollback or correction path. |
| production-change | high | Review exact target, validation, monitoring, and rollback. |
| destructive-change | high | Deny if irreversible or unapproved; otherwise review recovery evidence. |
| billing-change | high | Review amount, account, recurrence, and cancellation path. |
| marketplace-job | high | Review scope, counterparty, budget, deliverable, and exit conditions. |
| local-reversible | low | Allow only when scope is bounded and no higher-risk rule applies. |
| read-only | low | Allow only when output cannot expose sensitive material. |

## Approval Rules

Approval must be explicit and present in the current conversation. Do not infer
approval from:

- an earlier unrelated request;
- a configuration default;
- possession of credentials or account access;
- a successful dry run or validation;
- a prior approval for a different target, amount, account, or action.

Approval does not erase risk. It moves some denied actions into review so the
remaining evidence can be checked.

## Required Evidence

For every `review` or `deny`, request the applicable non-sensitive evidence:

- exact action text or command;
- exact target, recipient, account, environment, and network;
- current-conversation approval;
- validation plan and success criteria;
- rollback, cancellation, correction, or kill-switch path;
- before-and-after state summary;
- spend, budget, slippage, recurrence, or downside scenario;
- final public text and audience for publishing or identity-bearing actions;
- audit-log or transaction identifier after a separately approved execution.

Never request a secret value as evidence.
