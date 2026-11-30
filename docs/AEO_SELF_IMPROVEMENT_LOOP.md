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

Use this **after PR #38 is merged** and production has redeployed (or against a preview with `BASE_URL=`):

```
Read docs/aeo-score.json and docs/AEO_SELF_IMPROVEMENT_LOOP.md.
Run pnpm aeo:loop. Execute nextGoal. Verify with pnpm aeo:audit.
Commit, push, update PR. Max 10 passes.
/loop 30m re-check AEO baseline; fix remaining failures; pnpm aeo:loop; commit push.
Stop at SCORE 9/9 or after 10 passes — then run docs/GSC_AEO_PREP.md.
```

If production still shows pre-merge score (~3/9), wait for deploy, then re-run `pnpm aeo:loop` before coding.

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

## PageSpeed / CWV (mobile lab, Nov 30 2026)

Baseline from [PSI mobile](https://pagespeed.web.dev/analysis/https-lasvegasfamilyhomes-com/8xv6gxhow8pjsw0jorjb87?hl=en&form_factor=mobile): Performance **96**, Accessibility **88**, Best Practices **92**, SEO **100**. LCP 1.8s (H1). Follow-ups in this PR: form labels, touch targets, CSP `font-src` for widgetbe.com, compressed hero JPEG, RealScout script gated (CDN 404). Re-run PSI after merge.

## GSC handoff

See `docs/GSC_AEO_PREP.md` — resubmit sitemap, inspect `/llms.txt`, re-check Coverage.
