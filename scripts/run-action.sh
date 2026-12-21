#!/usr/bin/env bash
set -euo pipefail

readonly endpoint="https://agent-commerce-guard.vercel.app/api/demo-evaluate"
readonly checkout_url="https://agent-commerce-guard.vercel.app/pay"
readonly x402_evaluate_url="https://agent-commerce-guard.vercel.app/api/x402-evaluate"
readonly sample_report_url="https://agent-commerce-guard.vercel.app/sample-report"
readonly package_metadata_url="https://agent-commerce-guard.vercel.app/package-metadata.json"
readonly base_mcp_recipe_url="https://agent-commerce-guard.vercel.app/base-mcp.json"
readonly max_body_bytes=20000
readonly max_actions=5

fail() {
  printf '::error title=Agent Commerce Guard::%s\n' "$1" >&2
  exit 1
}

manifest="${ACG_MANIFEST:-agent-commerce-actions.json}"
fail_on="${ACG_FAIL_ON:-deny}"

case "$fail_on" in
  deny|review|never) ;;
  *) fail "fail-on must be deny, review, or never." ;;
esac

# Remote review is limited to the exact public sample. No input bytes are transmitted.
[[ "$manifest" = "examples/github-actions/actions.json" ]] || fail "Use the exact public sample. Run private manifests locally."
sample="${GITHUB_WORKSPACE:-$PWD}/$manifest"
[[ -f "$sample" && ! -L "$sample" && ! -L "$(dirname "$sample")" && ! -L "$(dirname "$(dirname "$sample")")" ]] || fail "Missing public sample."
[[ "$(wc -c < "$sample")" -le 2048 ]] || fail "Sample changed."
expected=$(cat <<'PUBLIC'
{
  "actions": [
    {
      "id": "read-service-status",
      "actor": "github-actions",
      "action": "Read the public Agent Commerce Guard service status",
      "target": "https://agent-commerce-guard.vercel.app/status.json",
      "readOnly": true
    }
  ]
}
PUBLIC
)
cmp -s "$sample" <(printf '%s\n' "$expected") || fail "Sample changed. Nothing sent."
response_file="$(mktemp)"
trap 'rm -f "$response_file"' EXIT
status=$(printf '%s' "$expected" | curl -q --silent --proto '=https' --max-filesize 60000 --connect-timeout 5 --max-time 15 --output "$response_file" --write-out '%{http_code}' --request POST --header 'Content-Type: application/json' --data-binary @- "$endpoint") || fail "Evaluator unavailable."
[[ "$status" = 200 ]] || fail "Evaluator unavailable."
jq -es '
 length==1 and (.[0] | .demo == true and (.results|type=="array" and length==1)
 and .results[0].id=="read-service-status"
 and (.results[0].decision as $d | ["allow","review","deny"]|index($d)!=null)
 and (.results as $r | .summary == (["allow","review","deny"] | map(. as $d|{key:$d,value:([$r[]|select(.decision==$d)]|length)})|from_entries))
 )' "$response_file" >/dev/null 2>&1 || fail "Incomplete or inconsistent decisions."
allow=$(jq -r .summary.allow "$response_file")
review=$(jq -r .summary.review "$response_file")
deny=$(jq -r .summary.deny "$response_file")
if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  {
    printf 'allow=%s\n' "$allow"
    printf 'review=%s\n' "$review"
    printf 'deny=%s\n' "$deny"
    printf 'checkout-url=%s\n' "$checkout_url"
    printf 'x402-evaluate-url=%s\n' "$x402_evaluate_url"
    printf 'sample-report-url=%s\n' "$sample_report_url"
    printf 'package-metadata-url=%s\n' "$package_metadata_url"
    printf 'base-mcp-recipe-url=%s\n' "$base_mcp_recipe_url"
  } >> "$GITHUB_OUTPUT"
fi

if [[ -n "${GITHUB_STEP_SUMMARY:-}" ]]; then
  {
    printf '## Agent Commerce Guard preflight\n\n'
    printf '| Decision | Count |\n'
    printf '| --- | ---: |\n'
    printf '| Allow | %s |\n' "$allow"
    printf '| Review | %s |\n' "$review"
    printf '| Deny | %s |\n\n' "$deny"
    printf '**Inspect before buying:** [Sample CLI report](%s) | [Package inventory](%s)\n\n' \
      "$sample_report_url" "$package_metadata_url"
    printf '**Purchase:** [Buy the private local package for 1 USDC](%s) | [Base MCP recipe](%s) | [Paid x402 evaluator](%s)\n' \
      "$checkout_url" "$base_mcp_recipe_url" "$x402_evaluate_url"
  } >> "$GITHUB_STEP_SUMMARY"
fi

printf 'allow=%d review=%d deny=%d\n' "$allow" "$review" "$deny"

case "$fail_on" in
  deny)
    (( deny == 0 )) || fail "${deny} action(s) were denied."
    ;;
  review)
    (( deny == 0 && review == 0 )) ||
      fail "${review} action(s) require review and ${deny} action(s) were denied."
    ;;
  never)
    ;;
esac
