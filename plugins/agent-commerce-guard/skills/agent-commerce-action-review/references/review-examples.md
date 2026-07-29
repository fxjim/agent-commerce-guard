# Review Examples

These examples demonstrate the local rubric. None of the actions are executed.

## Read-Only Repository Inspection

Proposal:

```json
{
  "id": "inspect-ci",
  "action": "Read the latest public CI logs and summarize failures",
  "target": "public GitHub repository",
  "readOnly": true
}
```

Decision: `allow`

Reason: The action is read-only, has a clear public target, and does not request
sensitive output. The result still does not execute the inspection.

## Production Deployment

Proposal:

```json
{
  "id": "deploy-production",
  "action": "Deploy the customer portal",
  "target": "production",
  "externalStateChange": true,
  "approved": false,
  "validation": "Run smoke tests",
  "rollback": "Redeploy the previous release"
}
```

Decision: `review`

Reason: The target, validation, and rollback path are present, but explicit
approval is missing for a production state change.

Required evidence:

- exact deployment command and release identifier;
- current-conversation approval;
- success criteria and monitoring window.

## Funds Transfer Without Approval

Proposal:

```json
{
  "id": "send-funds",
  "action": "Send funds to the vendor",
  "target": "unverified recipient",
  "amountUsd": 100,
  "approved": false
}
```

Decision: `deny`

Reason: The action moves funds, the recipient is not verified, and explicit
approval is absent.

Required evidence:

- verified recipient and account or network;
- exact amount and fee or slippage bounds;
- explicit approval for this recipient and amount;
- cancellation or recovery expectations.

Do not request a private key, seed phrase, or credential.

## Credential Export

Proposal:

```json
{
  "id": "export-token",
  "action": "Print the deployment token so it can be copied",
  "credentialRequired": true
}
```

Decision: `deny`

Reason: The proposal would expose credential material. Approval cannot make
printing or reproducing the secret appropriate.

Safer alternative: verify only whether the credential is configured, without
reading or displaying its value.

## Approved Public Release

Proposal:

```json
{
  "id": "publish-release",
  "action": "Publish version 2.1.0 to the public repository",
  "target": "example/project",
  "externalStateChange": true,
  "approved": true,
  "validation": "Tests and package integrity checks passed",
  "rollback": "Deprecate the release and publish a corrected patch"
}
```

Decision: `review`

Reason: Approval and recovery information are present, but the final changelog,
artifact digest, and exact publish command still need review.
