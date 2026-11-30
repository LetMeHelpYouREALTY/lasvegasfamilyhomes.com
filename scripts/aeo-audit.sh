#!/usr/bin/env bash
# AEO / GEO / SEO self-improvement audit for lasvegasfamilyhomes.com
# Exit 0 when score >= MIN_SCORE (default 7/9). Designed for cron / GitHub Actions.
set -euo pipefail

BASE_URL="${BASE_URL:-https://www.lasvegasfamilyhomes.com}"
MIN_SCORE="${MIN_SCORE:-7}"
PASS=0
FAIL=0
NOTES=()

check() {
  local name="$1"
  local ok="$2"
  local detail="${3:-}"
  if [[ "$ok" == "1" ]]; then
    echo "PASS  $name${detail:+ — $detail}"
    PASS=$((PASS + 1))
  else
    echo "FAIL  $name${detail:+ — $detail}"
    FAIL=$((FAIL + 1))
    NOTES+=("$name: $detail")
  fi
}

html_get() {
  curl -fsSL --max-time 45 "$1" 2>/dev/null || true
}

head_code() {
  curl -sI --max-time 20 "$1" | awk 'BEGIN{c=0} /^HTTP/{c=$2} END{print c}'
}

echo "AEO audit · $BASE_URL · $(date -u +%Y-%m-%dT%H:%MZ)"
echo "================================================"

# 1. Server-rendered JSON-LD with entity @id
HOME_HTML="$(html_get "$BASE_URL/")"
if echo "$HOME_HTML" | grep -q 'application/ld+json' \
  && echo "$HOME_HTML" | grep -qE '#(organization|person|website|agent)'; then
  check "1 JSON-LD + entity @id" 1 "home has ld+json and entity anchors"
else
  check "1 JSON-LD + entity @id" 0 "missing ld+json or #organization/#person/#website/#agent"
fi

# 2. Blog Article dateModified
BLOG_HTML="$(html_get "$BASE_URL/blog/why-the-ridges-most-expensive-listings-rarely-linger")"
if echo "$BLOG_HTML" | grep -q 'dateModified'; then
  check "2 Blog dateModified" 1
else
  check "2 Blog dateModified" 0 "BlogPosting missing dateModified"
fi

# 3. FAQPage where FAQs exist
FAQ_HTML="$(html_get "$BASE_URL/faq")"
BUYERS_HTML="$(html_get "$BASE_URL/buyers")"
if echo "$FAQ_HTML" | grep -q 'FAQPage' || echo "$BUYERS_HTML" | grep -q 'FAQPage'; then
  check "3 FAQPage schema" 1
else
  check "3 FAQPage schema" 0 "no FAQPage on /faq or /buyers"
fi

# 4. robots.txt AI allowlist (sample of 18)
ROBOTS="$(html_get "$BASE_URL/robots.txt")"
AI_HITS=0
for ua in GPTBot OAI-SearchBot ClaudeBot PerplexityBot Google-Extended Bytespider; do
  if echo "$ROBOTS" | grep -qi "$ua"; then
    AI_HITS=$((AI_HITS + 1))
  fi
done
if [[ "$AI_HITS" -ge 4 ]] && echo "$ROBOTS" | grep -q 'Disallow: /api/'; then
  check "4 robots AI allowlist" 1 "$AI_HITS sampled UAs + /api/ disallow"
else
  check "4 robots AI allowlist" 0 "need explicit AI UAs and Disallow /api/ (hits=$AI_HITS)"
fi

# 5. llms.txt
LLMS_CODE="$(head_code "$BASE_URL/llms.txt")"
if [[ "$LLMS_CODE" == "200" ]]; then
  check "5 llms.txt" 1 "HTTP 200"
else
  check "5 llms.txt" 0 "HTTP $LLMS_CODE"
fi

# 6. Entity @id anchors (dedicated check on graph)
if echo "$HOME_HTML" | grep -q '#organization' \
  && echo "$HOME_HTML" | grep -q '#person' \
  && echo "$HOME_HTML" | grep -q '#website'; then
  check "6 Entity @id anchors" 1 "#organization #person #website"
else
  check "6 Entity @id anchors" 0 "missing one of #organization #person #website"
fi

# 7. AggregateRating — intentional skip for LocalBusiness self-reviews (Google policy)
# Pass if site does NOT self-serve AggregateRating on RealEstateAgent OR documents third-party rating visibly.
if echo "$HOME_HTML" | grep -q 'Realtor.com' || echo "$HOME_HTML" | grep -qi 'aggregateRating'; then
  # Prefer no self AggregateRating on org; visible third-party mention is OK
  if echo "$HOME_HTML" | grep -A2 '"@type":"RealEstateAgent"' | grep -q 'aggregateRating'; then
    check "7 AggregateRating policy" 0 "LocalBusiness AggregateRating may violate Google self-review rules"
  else
    check "7 AggregateRating policy" 1 "no self AggregateRating on agent; third-party mention OK"
  fi
else
  check "7 AggregateRating policy" 1 "no self-serving AggregateRating (Google-safe)"
fi

# 8. Sitemap lastmod not uniform
SITEMAP="$(html_get "$BASE_URL/sitemap.xml")"
URL_COUNT="$(echo "$SITEMAP" | grep -c '<loc>' || true)"
LASTMOD_COUNT="$(echo "$SITEMAP" | grep -c '<lastmod>' || true)"
UNIQUE_LASTMOD="$(echo "$SITEMAP" | grep -oP '(?<=<lastmod>)[^<]+' | sort -u | wc -l | tr -d ' ')"
THIN_ZIP="$(echo "$SITEMAP" | grep -c '/89011/co-op' || true)"
if [[ "$URL_COUNT" -gt 0 && "$THIN_ZIP" -eq 0 ]]; then
  if [[ "$LASTMOD_COUNT" -eq 0 ]]; then
    check "8 Sitemap lastmod / inventory" 1 "no uniform lastmod; thin zip×type absent ($URL_COUNT urls)"
  elif [[ "$UNIQUE_LASTMOD" -gt 1 ]]; then
    check "8 Sitemap lastmod / inventory" 1 "$UNIQUE_LASTMOD unique lastmods; no thin co-op zip"
  else
    check "8 Sitemap lastmod / inventory" 0 "uniform lastmod across sitemap ($UNIQUE_LASTMOD unique)"
  fi
else
  check "8 Sitemap lastmod / inventory" 0 "urls=$URL_COUNT thin_zip_type=$THIN_ZIP"
fi

# 9. Extractable lead-answer content (H2/H3 + direct answer pattern on neighborhood)
NB_HTML="$(html_get "$BASE_URL/neighborhoods/summerlin")"
if echo "$NB_HTML" | grep -qi 'quick answer\|median\|What is the median'; then
  check "9 Extractable lead answers" 1 "neighborhood has answer-first copy"
else
  check "9 Extractable lead answers" 0 "no lead-answer pattern on /neighborhoods/summerlin"
fi

SCORE=$((PASS))
TOTAL=$((PASS + FAIL))
echo "================================================"
echo "SCORE  $SCORE / $TOTAL  (min $MIN_SCORE)"
if [[ "${#NOTES[@]}" -gt 0 ]]; then
  echo "Failures:"
  for n in "${NOTES[@]}"; do echo "  - $n"; done
fi

if [[ "$SCORE" -lt "$MIN_SCORE" ]]; then
  echo "RESULT fail — below threshold; fix drift and re-run."
  exit 1
fi
echo "RESULT pass"
exit 0
