# Google Search Console + AEO Prep — lasvegasfamilyhomes.com

Last updated: 2026-12-01 (America/Los_Angeles)

## Status

- Production AEO rubric: **9/9** (`docs/aeo-score.json` phase `live_pass`)
- RealScout script: `https://em.realscout.com/widgets/realscout-web-components.umd.js` (`type="module"`, once)
- Entity graph ships once from root layout (`#organization` `#person` `#website`)

## Do this in GSC (human — needs console access)

1. **Sitemaps** → Add / re-submit  
   `https://www.lasvegasfamilyhomes.com/sitemap.xml`  
   Expect lean inventory (no thin zip×type facets). Confirm URL count in Coverage.

2. **robots.txt** → Open in GSC tester  
   Expect: `Allow: /`, `Disallow: /api/`, named AI crawlers each with `Disallow: /api/`.

3. **URL Inspection** (priority — Request indexing if still “Discovered – not indexed”)  
   - `/`  
   - `/llms.txt` (must be 200, text/plain or text)  
   - `/neighborhoods/summerlin`  
   - `/buyers`  
   - `/home-search`  
   - `/blog/why-the-ridges-most-expensive-listings-rarely-linger`

4. **Pages → Why pages aren’t indexed**  
   Re-validate after sitemap triage. Upload fresh Coverage / redirects / 404 / robots-blocked / duplicate exports when available.

5. **Enhancements → Review snippets**  
   Leave AggregateRating off LocalBusiness (Google self-review rule). `itemReviewed` already cleared historically.

6. **PageSpeed**  
   Re-run mobile PSI after each production deploy; keep Performance ≥90, Accessibility ≥90, SEO 100.

## Self-improvement loop

```bash
pnpm aeo:loop
# or against preview:
BASE_URL=https://<preview> pnpm aeo:loop
```

Persists `docs/aeo-score.json` with `nextGoal`.  
Playbook: `docs/AEO_SELF_IMPROVEMENT_LOOP.md`  
CI: `.github/workflows/aeo-audit.yml` (main push + Monday cron)

## Fair housing

Describe sqft, amenities, named campuses, commute times. Never “safe,” “good schools,” or “family-friendly” as proxies.
