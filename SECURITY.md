# Security

Use [private reporting](https://github.com/fxjim/agent-commerce-guard/security/advisories/new) for a suspected security issue. The Guard maintainer triages reports and coordinates a fix and release. Include the affected version, impact and a fictional example. Omit private receipts, customer records, secrets and payment authorizations.

## Release procedure

The maintainer reviews the exact production dependency lock, signature checks, runtime, private archive inventory, transport and fulfillment tests separately from this public repository. Run those checks on a maintained Node 24 patch. This repository contains no buyer package or private integration SDK. Check the latest public release manifest against the downloaded file before use. The manifest attestation covers the reviewed digest declaration only. It does not attest to the private build process.

Main requires a pull request and the smoke check. No force push or branch deletion. Update release tags only after verifying the merged commit. Publish the registry manually from main. For recovery, restore the last known safe version through a revert pull request with the same checks. If checks are unavailable hold publication, restore the checks and reconcile any uncertain payments before resuming fulfillment. Keep the release reviewer and deployment confirmation in the private handoff.

To verify the signed declaration save release.json from this repository, then run `gh attestation verify release.json --repo fxjim/agent-commerce-guard --signer-workflow fxjim/agent-commerce-guard/.github/workflows/attest.yml`. Compare its sha256 field with `shasum -a 256` on the toolkit before extraction. Stop if either check fails.
