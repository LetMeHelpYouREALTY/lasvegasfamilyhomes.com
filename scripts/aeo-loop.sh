#!/usr/bin/env bash
# AEO self-improvement loop step:
#   1) Run machine-verifiable audit
#   2) Persist score + next failing criterion for the next agent turn
#   3) Exit non-zero when below MIN_SCORE (so CI /loop can fail closed)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BASE_URL="${BASE_URL:-https://www.lasvegasfamilyhomes.com}"
MIN_SCORE="${MIN_SCORE:-7}"
SCORE_FILE="${SCORE_FILE:-docs/aeo-score.json}"
AUDIT_LOG="$(mktemp)"

export BASE_URL MIN_SCORE
chmod +x scripts/aeo-audit.sh

set +e
./scripts/aeo-audit.sh 2>&1 | tee "$AUDIT_LOG"
AUDIT_EXIT=${PIPESTATUS[0]}
set -e

python3 - "$AUDIT_LOG" "$SCORE_FILE" "$BASE_URL" "$MIN_SCORE" "$AUDIT_EXIT" <<'PY'
import json, re, sys
from datetime import datetime, timezone

log_path, score_file, base_url, min_score, audit_exit = sys.argv[1:6]
text = open(log_path, encoding="utf-8", errors="replace").read()
m = re.search(r"^SCORE\s+(\d+)\s*/\s*(\d+)", text, re.M)
score = int(m.group(1)) if m else 0
total = int(m.group(2)) if m else 9
failures = []
for line in text.splitlines():
    if line.startswith("FAIL"):
        failures.append(line[4:].strip())
if failures:
    next_criterion = failures[0]
    next_goal = (
        f"/goal AEO: fix → {next_criterion} on lasvegasfamilyhomes.com "
        f"(BASE_URL={base_url})"
    )
else:
    next_criterion = "none (all pass)"
    next_goal = (
        "/goal AEO maintain 9/9 on lasvegasfamilyhomes.com — "
        "re-audit after GSC/PageSpeed exports"
    )
# Pre-merge production audits often fail — code is on the PR, not live yet.
prod = "lasvegasfamilyhomes.com" in base_url
phase = "live_pass" if int(audit_exit) == 0 else (
    "awaiting_deploy" if prod and failures else "needs_fix"
)
payload = {
    "site": "lasvegasfamilyhomes.com",
    "baseUrl": base_url,
    "checkedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
    "score": score,
    "total": total,
    "minScore": int(min_score),
    "passed": int(audit_exit) == 0,
    "phase": phase,
    "nextCriterion": next_criterion,
    "nextGoal": next_goal,
    "failures": failures,
    "kickoff": (
        "After PR #38 merges and production deploys: "
        "pnpm aeo:loop → execute nextGoal → re-audit until SCORE 9/9. "
        "Read docs/AEO_SELF_IMPROVEMENT_LOOP.md."
    ),
    "gscPrep": "docs/GSC_AEO_PREP.md",
    "pr": "https://github.com/LetMeHelpYouREALTY/lasvegasfamilyhomes.com/pull/38",
}
open(score_file, "w", encoding="utf-8").write(json.dumps(payload, indent=2) + "\n")
print()
print(f"Wrote {score_file}")
print(f"PHASE {phase}")
print(f"NEXT  {next_goal}")
print()
print("Loop ready: paste nextGoal into a fresh agent turn, or run:")
print("  /loop 30m re-check AEO; execute nextGoal; pnpm aeo:loop; commit push")
PY

rm -f "$AUDIT_LOG"
exit "$AUDIT_EXIT"
