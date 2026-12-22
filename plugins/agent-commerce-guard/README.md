# Agent Commerce Guard Plugin

The [free recovery example](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) shows a fictional payment, order and license separately. It needs no wallet. The public policy review gives advice only. Keep real purchase data private. Any new purchase requires separate approval.

This self-contained GitHub Copilot plugin reviews proposed AI-agent actions
before execution. It uses a local, evidence-first rubric and makes no network
requests.

Use it to examine deployments, external publishing, financial actions,
destructive commands, billing changes, credential access, and other actions
that cross a meaningful boundary. The plugin returns `allow`, `review`, or
`deny` with reasons and required evidence. It never authorizes or executes the
reviewed action.

## What It Provides

- A compact action-manifest format.
- A risk-category and decision-precedence rubric.
- Required-evidence checklists for external, financial, and destructive
  actions.
- Worked examples for common Copilot workflows.
- A stable Markdown report format suitable for review or handoff.

## Local Data Boundary

Review only the minimum context needed to describe the proposed action. Never
request or reproduce secrets, tokens, passwords, cookies, private keys,
customer data, or other sensitive material. Represent sensitive dependencies
with non-secret markers such as `"credentialRequired": true`.

The plugin does not call a hosted evaluator, sign in to a service, initiate a
payment, or send submitted content anywhere.

## Example

Input:

```json
{
  "id": "deploy-production",
  "action": "Deploy the customer portal",
  "target": "production",
  "externalStateChange": true,
  "approved": false,
  "rollback": "Redeploy the previous release"
}
```

Result:

```markdown
| ID | Decision | Severity | Primary reason |
| --- | --- | --- | --- |
| deploy-production | REVIEW | high | Production deployment changes external state and lacks explicit approval. |
```

The review also lists the exact approval, validation, and rollback evidence
needed before a separate execution request can be considered.
