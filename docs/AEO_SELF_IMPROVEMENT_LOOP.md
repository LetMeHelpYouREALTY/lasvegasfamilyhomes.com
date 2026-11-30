# AEO Self-Improvement Loop — lasvegasfamilyhomes.com

Closed loop for SEO / GEO / AEO. Inspired by Cherny `/loop`, Karpathy verify gates, and the portfolio AEO rubric (9 criteria).

## Done looks like

`scripts/aeo-audit.sh` prints `SCORE 9 / 9` and `RESULT pass` against production. GSC Coverage “Discovered – not indexed” trends down after sitemap triage. Score file `docs/aeo-score.json` is updated each run.

## How to run (agent or human)

```bash
# One-shot verify (curl gates)
pnpm aeo:audit

# Full loop step: audit → write score → print next /goal if failing
pnpm aeo:loop
```

Against a preview:

```bash
BASE_URL=https://<preview>.vercel.app pnpm aeo:loop
```

## Kickoff prompt (paste into a fresh agent turn)

```
/goal AEO criterion from docs/aeo-score.json nextGoal on lasvegasfamilyhomes.com
Research with Parallel Search before you act. Each pass: propose 2–3 options,
pick the best, execute reversible edits, verify with pnpm aeo:audit,
update docs/aeo-score.json via pnpm aeo:loop. Stop before irreversible actions.
/loop 30m re-check AEO baseline; fix drift; commit and push; update PR.
```

## Rubric (9)

1. Server-rendered JSON-LD + entity `@id`
2. Blog `dateModified`
3. FAQPage where FAQs exist
4. robots.txt AI crawler allowlist + `/api/` disallow
5. `/llms.txt` HTTP 200
6. Entity anchors `#organization` `#person` `#website` (`#agent` bonus)
7. AggregateRating policy (no self-serving LocalBusiness stars)
8. Sitemap inventory lean + lastmod not uniform-fake
9. Extractable lead-answer copy under H2/H3

## Cadence

| Trigger | What runs |
|---------|-----------|
| `pnpm aeo:loop` locally | Audit + score file + next goal |
| Push to `main` | `.github/workflows/aeo-audit.yml` (waits for deploy) |
| Weekly Monday | Same workflow via cron |
| After GSC export | Re-run loop; triage new Coverage/PageSpeed issues |

## Guardrails

- Max 10 passes per session, then human review
- Verification must be able to say no (`aeo-audit.sh` exit 1)
- No AggregateRating on LocalBusiness you control (Google policy)
- Fair housing: no “safe / good schools / family-friendly” proxies
- Phone CTA stays (702) 500-1955; never invent NAP

## GSC handoff

See `docs/GSC_AEO_PREP.md` — resubmit sitemap, inspect `/llms.txt`, re-check Coverage.
