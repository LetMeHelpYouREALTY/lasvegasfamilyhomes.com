# Google Search Console + AEO Prep — lasvegasfamilyhomes.com

Last updated: 2026-11-30 (America/Los_Angeles)

## After this PR deploys to production

1. **Sitemaps** → Add / re-submit  
   `https://www.lasvegasfamilyhomes.com/sitemap.xml`  
   Confirm URL count drops (~75 listing SEO URLs + core pages, not ~310 zip×type facets).

2. **robots.txt** → Open in GSC tester  
   Expect: `Allow: /`, `Disallow: /api/`, named AI crawlers (GPTBot, ClaudeBot, …) each with `Disallow: /api/`.

3. **URL Inspection** (priority)  
   - `/`  
   - `/llms.txt` (must be 200, text)  
   - `/neighborhoods/summerlin`  
   - `/buyers`  
   - `/blog/why-the-ridges-most-expensive-listings-rarely-linger`  
   Request indexing only for high-value pages still in “Discovered – not indexed”.

4. **Pages → Why pages aren’t indexed**  
   Re-validate after sitemap triage: Discovered-not-indexed should shrink as Google stops being asked to crawl thin facets.

5. **Enhancements → Review snippets**  
   “Missing itemReviewed” already cleared (0 since 2026-10-04). Leave AggregateRating off LocalBusiness (Google self-review rule).

## Self-improvement loop

```bash
pnpm aeo:loop
# or:
BASE_URL=https://www.lasvegasfamilyhomes.com pnpm aeo:audit
```

Persists `docs/aeo-score.json` with `nextGoal` for the next agent turn.  
Full loop playbook: `docs/AEO_SELF_IMPROVEMENT_LOOP.md`

GitHub Action: `.github/workflows/aeo-audit.yml`  
- On push to `main` (after deploy settle)  
- Weekly Monday  
- Manual `workflow_dispatch`

Rubric (9): JSON-LD + @id · blog dateModified · FAQPage · robots AI allowlist · llms.txt · entity anchors · AggregateRating policy · sitemap inventory · lead-answer copy.

## Fair housing

Describe sqft, amenities, named campuses, commute times. Never “safe,” “good schools,” or “family-friendly” as proxies.
