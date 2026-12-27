# SEO & GEO Audit + Top-3 Roadmap — Sustech Technology Ltd

_Audit date: 2026-12-27 · Site: https://www.sustechltd.com · Author: engineering_

## 0. Honest framing (read first)

- **No agency or tool can guarantee a "top 3" position.** Rankings are decided by
  Google and the AI answer engines weighing this site against competitors, by
  backlink authority, and by searcher intent — over weeks, not days. This plan
  maximises the _probability_ of top-3 and removes everything holding the site back.
- **The ranking drop is almost certainly the domain migration.** The site backend
  was cut over to the new VPS on **2026-12-17** (~10 days before this audit). A dip
  in the first 2–8 weeks after a migration is normal and usually temporary while
  Google re-crawls, re-indexes, and transfers authority through the 301s.
- **Fundamentals are strong.** This is _accelerate + polish_, not _rebuild_. The
  heaviest levers from here are **off the code**: Search Console re-indexing,
  Google Business Profile, local citations/backlinks, and CMS content depth.

## 1. What I verified live (evidence)

| Check | Result | Verdict |
|---|---|---|
| Homepage indexable | 200, no `noindex` meta, no `X-Robots-Tag` | ✅ |
| `robots.txt` | Allows Googlebot/Bingbot + 20 AI bots; disallows /admin,/api,/preview | ✅ excellent |
| `sitemap.xml` | 200, 61 URLs, accurate `lastmod` from CMS | ✅ |
| `llms.txt` | 200, 14.6 KB, rich company/entity description | ✅ strong GEO |
| Canonicals | Self-referential on every key page | ✅ |
| Structured data | Organization + LocalBusiness + WebSite `@graph`, `knowsAbout`, Breadcrumb, Article+citations | ✅ strong |
| apex → www | `https://sustechltd.com` → 301 → `https://www.sustechltd.com` | ✅ |
| http → https | redirected | ⚠️ `http://apex` takes 2 hops (apex→https-apex→www) |
| Old-URL 301 map | `/about/page`, `/contact/page`, `/service/page`, `/single/service/page/N`, `/all/products` → 308 to relevant pages | ✅ mostly |
| Redirect gaps | `/service/page/1` → 404, `/index.php` → 404 | ⚠️ verify in GSC |
| Core Web Vitals | Not measurable here (PSI unkeyed = 429; no CrUX field data yet — site too new) | ⏳ measure with key/GSC |

**Bottom line:** the site is fully crawlable, indexable, schema-rich, and
AI-friendly. There is no "fundamentals" emergency. The drop is transition + the
fixable items below.

## 2. Prioritised actions

### P0 — Only you can do these, and they matter most (do this week)

1. **Google Search Console** (the single highest-impact action):
   - Verify the property (add both `https://www.sustechltd.com` and the domain property).
   - Submit `https://www.sustechltd.com/sitemap.xml`.
   - **URL Inspection → Request Indexing** for the homepage + top ~12 pages
     (home, about, services, each top service, projects, contact, products).
   - Open **Pages (Indexing)**: look for "Crawled – currently not indexed",
     "Discovered – not indexed", redirect errors, and **404s**. Export the 404
     list — that tells us exactly which old URLs still need a 301 (see P1-1).
   - Confirm **no Manual Actions** and **no Security Issues**.
   - Check **Performance**: is average position recovering week-on-week? (Expected.)
2. **Bing Webmaster Tools** — verify, submit sitemap (feeds Bing + ChatGPT search).
3. **Google Business Profile** (Chattogram): claim/verify, exact NAP match to the
   site, primary category **"Solar energy contractor"** (+ "Electrical contractor",
   "Engineering consultant"), service area = Bangladesh, photos, and start
   collecting reviews. This wins local + "near me" + Chattogram queries.
4. **Confirm authority transfer:** every old page that had rankings/backlinks must
   301 to a _relevant_ page (not home). Source the list from GSC + the old sitemap.

### P1 — Code (engineering ships; low risk)

1. **Complete the redirect map** in `next.config.ts` — but only for old URLs the
   GSC 404 export confirms existed (avoid inventing redirects for URLs that never
   existed, which creates soft-404 noise). Candidates seen: `/service/page/:n`.
2. **Collapse the apex redirect chain** at Cloudflare so `http://sustechltd.com`
   goes straight to `https://www.sustechltd.com` in one hop (edge rule, not code).
3. **FAQPage schema** on the homepage + each service page (mirrors visible FAQ
   content) — strong answer-engine / rich-result win.
4. **Service / Product / Project detail schema** — ensure `Service`, `Product` +
   `Offer`, and project `CreativeWork` JSON-LD mirror visible content on every
   detail page.
5. **Internal linking** — each service page links to related services, relevant
   projects, and `/request-quote` with descriptive anchor text.

### P2 — CMS content (admin edits, or prepared via apply scripts; do NOT hardcode)

Per the CMS-first principle, SEO _text_ lives in Payload, not code.

1. **Title/meta rewrite for geo + commercial intent**, e.g.
   - Home → `Solar, Electrical EPC & Safety Engineering Company in Bangladesh | Sustech`
   - Services index → `Industrial Solar & Electrical EPC Services in Bangladesh | Sustech`
   - Per-service → match the exact query: `Rooftop Solar Net Metering EPC in Bangladesh`,
     `Substation & Switchgear Contractor in Chattogram`, `Lightning Protection (IEC 62305) Bangladesh`.
2. **Own the Chattogram niche** — most competitors are Dhaka-centric. Lead with
   Chattogram on home/about/contact + GBP; it's a winnable, high-intent angle.
3. **High-intent knowledge content** (real search demand, feeds the funnel + AI
   citations): "Rooftop solar net metering in Bangladesh — 2025 guideline (100% of
   sanctioned load)", "Industrial solar ROI / payback in Bangladesh", "IDCOL 6%
   solar financing", per-utility net-metering guides (BPDB / DESCO / DPDC / BREB),
   "Lightning protection standards for factories (IEC 62305)".
4. **Flagship case studies** (WFP, CUET, Eastport 100 kWp, 1.5 MW BESS) with real
   specifics → E-E-A-T + project schema. Real numbers only (per CLAUDE.md).

### P3 — Authority & ongoing (the real top-3 driver, 3–6 months)

1. **Backlinks / citations:** SREDA net-metered installer database, BSREA
   membership, Chittagong Chamber, trade directories, manufacturer "find a partner"
   pages (Growatt / JA Solar / Jinko / Hithium / Atomberg), and earned press
   (pv-magazine, tbsnews, The Financial Express).
2. **Consistent NAP** across every directory.
3. **Content velocity:** 1–2 quality articles/month + news for each new project.
4. **Reviews** on GBP and relevant platforms.

## 3. Competitor & keyword intel (Dec 2026)

**Competitors surfaced:** Scube Technologies (~400 MW installed), Solar EPC
Development Ltd (30 MW+ pipeline), Cynergy, Solshare, Solaric Group, FloSolar,
Superior Electromechanical, SuperStar, Sungrow. **Most are Dhaka-centric** →
Chattogram is an open lane.

**Opportunity:** the SERP for these terms is dominated by LinkedIn profiles, NGO
market reports (GIZ/EEAS/IEEFA), and directories — **few strong dedicated company
pages.** Well-built service + knowledge pages can out-rank them.

**Priority keyword themes:**
- Commercial: "solar EPC company Bangladesh", "industrial rooftop solar Bangladesh",
  "net metering solar Bangladesh", "substation contractor Bangladesh", "lightning
  protection Bangladesh", "[service] in Chattogram".
- Informational→capture: net metering 2025 rules, solar ROI/payback, IDCOL financing,
  per-utility approval guides.

## 4. Measurement (so we know it's working)

- **GSC weekly:** impressions, clicks, average position, indexed-page count trend.
- **Rank tracking from a Bangladesh location** — US tools and generic web search do
  **not** reflect the local BD SERP. Use Ahrefs/SEMrush with BD geo, or manual
  incognito checks via a BD location.
- **CWV:** PSI with an API key + the GSC Core Web Vitals report once field data accrues.

## 5. Realistic timeline

- **Re-indexing recovery:** 2–8 weeks (clean migration assumed; mostly confirmed).
- **Chattogram-local + long-tail/informational top-3:** achievable within weeks of
  the content + GBP work.
- **Top-3 on competitive national head terms** ("solar EPC company Bangladesh"):
  a 3–6 month content + authority program. Steady, not instant.
