# SEO Content Execution Pack — Sustech Technology Ltd

_Companion to `seo-geo-audit-2026-12.md`. Dec 2026. Covers the competitor deep-dive,
exact title/meta rewrites, a local-code content gap, high-intent article briefs, and a
backlink target list. Everything here is CMS/off-site work — the code already supports it._

> **Apply via:** Payload admin (`/admin`) SEO fields per page/service, or an
> `apply-*` script run on the VPS. Follow CLAUDE.md: **real numbers only**, no
> invented stats/certs/clients. Market figures below are cited context for
> *articles* (with sources), not claims about Sustech.

---

## 1. Competitor deep-dive (Dec 2026)

**The SERP is weak — that's the opportunity.** For nearly every core term, Google's
first page is LinkedIn profiles, NGO market reports (GIZ, EEAS, IEEFA, CPD), and
directories — **very few strong, dedicated company service pages.** Well-built,
locally-specific pages can out-rank them.

| Vertical | Who shows up | Read |
|---|---|---|
| Solar EPC (national) | Scube (~400 MW), Solar EPC Development (30 MW+ pipeline), Cynergy, Solshare, Solaric, FloSolar, Superior Electromechanical, SuperStar, Sungrow, Joules Power | Crowded but **Dhaka-centric**; most rank via LinkedIn/press, not strong site pages |
| Solar — Chattogram | Chittagong Power Co. (BSRM sister), Youngone (own rooftop), Technaf Solartech | **Thin.** Real local opening for "Chattogram/Chittagong" intent |
| Substation / switchgear | Energypac (big), Systech, Saad Engineering, Wide Tech, ETCBL Global | Established incumbents; hardest vertical — differentiate on EPC-under-one-roof |
| Lightning protection | **Techno Apogee** (dedicated LPS page), RKW Group | Beatable: one main competitor with a good page — see §3 |

**Strategic takeaways**
1. **Lead with Chattogram.** Competitors are overwhelmingly Dhaka. Own
   "solar / electrical EPC in Chattogram / Chittagong" — a winnable, high-intent lane.
2. **Lightning protection is the most winnable vertical.** Only Techno Apogee ranks
   with a real page — and it wins partly by citing **local code (BNBC 2020 Part 8
   Ch 6) + DIFE factory-approval compliance**, not just IEC 62305. Match and beat it (§3).
3. **Compete on content where rivals have none** — net-metering, ROI, compliance,
   per-utility guides (§4). These capture buyers before they shortlist.

---

## 2. Title & meta rewrites (copy-paste into Payload SEO fields)

Your **homepage title is already good** ("Sustech Technology Ltd — Industrial Solar,
Electrical EPC & Safety Engineering"). The weak spots are the listing/service pages
using the generic "X · Sustech Technology Ltd" fallback — they waste the most valuable
on-page keyword real estate. Pattern: **primary keyword + geo + brand**, ≤60 chars where
possible; meta description 150–160 chars with a benefit + CTA.

### Listing pages
| Page | Proposed `<title>` |
|---|---|
| `/services` | `Industrial Solar & Electrical EPC Services in Bangladesh \| Sustech` |
| `/projects` | `Our Projects — Solar & Electrical EPC in Bangladesh \| Sustech` |
| `/products` | `Solar, Electrical & Safety Products in Bangladesh \| Sustech` |
| `/solutions` | `Energy & Electrical Solutions by Sector — Bangladesh \| Sustech` |
| `/contact` | `Contact Sustech — Solar & Electrical EPC, Chattogram, Bangladesh` |

### Service pages (geo + exact-intent)
| Service slug | Proposed `<title>` |
|---|---|
| `solar-renewable` | `Industrial & Commercial Solar EPC in Bangladesh (On-grid, Net Metering) \| Sustech` |
| `bess-storage` | `Battery Energy Storage (BESS / LiFePO4) in Bangladesh \| Sustech` |
| `lps-earthing` | `Lightning Protection & Earthing in Bangladesh — IEC 62305 / BNBC 2020 \| Sustech` |
| `electrical-epc` | `Industrial Electrical EPC Contractor in Bangladesh \| Sustech` |
| `substation-hv` | `Substation & HT/LT Switchgear Contractor in Bangladesh \| Sustech` |
| `inspection-testing` | `Electrical Testing, Inspection & DIFE Compliance in Bangladesh \| Sustech` |
| `fire-safety` | `Fire Detection & Public Address (PA) Systems in Bangladesh \| Sustech` |
| `industrial-lighting` | `Industrial LED & High-bay Lighting in Bangladesh \| Sustech` |
| `energy-saving-fans` | `Energy-efficient BLDC Industrial Fans (Atomberg) in Bangladesh \| Sustech` |
| `training-safety` | `Workplace Electrical Safety Training in Bangladesh \| Sustech` |
| `data-center-solutions` | `Data Center Electrical & Power Solutions in Bangladesh \| Sustech` |
| `it-solutions` | `IT & Smart Building Solutions in Bangladesh \| Sustech` |
| `lighting-distribution` | `Lighting & Electrical Distribution Supply in Bangladesh \| Sustech` |

**Meta description formula** (example for `solar-renewable`):
> _Turnkey rooftop & ground-mount solar EPC for factories and commercial sites across
> Bangladesh — on-grid net metering, off-grid and hybrid. Engineered to SREDA & IEC
> standards. Request a free consultation._

---

## 3. Local-code content gap (highest-leverage quick content win)

Your schema/content cite **IEC 62305 / NFPA 780 / IEEE 80** (international). The
competitor that ranks (Techno Apogee) also cites **BNBC 2020 Part 8, Chapter 6** (the
Bangladesh National Building Code lightning requirements) and **DIFE** factory-approval
compliance — the exact terms a Bangladeshi factory buyer and inspector search for.

**Action:** On `lps-earthing`, `inspection-testing`, `electrical-epc`, and `fire-safety`,
add a short "Local compliance" block referencing **BNBC 2020 Part 8 Ch 6**, **DIFE**
clearance, **Chief Electric Inspector (OCEI)** approvals, and **SREDA** net-metering —
alongside the international standards you already list. (Verify each applies to that
service; add only what's accurate.) This adds high-intent local keywords and trust
signals competitors use, without inventing anything.

---

## 4. High-intent article briefs (knowledge hub)

Each targets real search demand with little strong competition, feeds the RFQ funnel,
and earns AI-engine citations. Draft in the CMS `knowledge` collection with the Article
schema (citations supported). **Verify all figures against the cited 2025 sources before
publishing.**

1. **Rooftop Solar Net Metering in Bangladesh — the 2025 Guideline, Explained**
   - Target: _net metering Bangladesh, rooftop solar net metering 2025_
   - Cover: 2025 revision raising eligible capacity to **100% of sanctioned load** (up
     from 70%); application via the distribution utility (BPDB/DESCO/DPDC/BREB/NESCO)
     and SREDA's National Solar Help Desk; eligibility; typical timeline; what a C&I
     buyer must prepare. CTA → `/services/solar-renewable`.

2. **Industrial Solar ROI & Payback in Bangladesh**
   - Target: _solar payback Bangladesh, industrial solar ROI_
   - Cover: CAPEX vs OPEX / PPA / rooftop-lease models; typical payback ranges (cite
     market examples, e.g. ~2.3 yrs reported by Solaric — _verify_); **IDCOL ~6% soft
     loan** financing (verify current terms); tariff-offset logic. CTA → `/request-quote`.

3. **Lightning Protection for Factories in Bangladesh — IEC 62305, BNBC 2020 & DIFE**
   - Target: _lightning protection Bangladesh, BNBC lightning, factory lightning compliance_
   - Cover: risk assessment, LPL/LPS levels, down-conductors & earthing, surge
     protection; **BNBC 2020 Part 8 Ch 6**; DIFE/factory building approval; earth-
     resistance testing. Directly out-depths Techno Apogee. CTA → `/services/lps-earthing`.

4. **Net-Metering Approval, Utility by Utility (BPDB · DESCO · DPDC · BREB)**
   - Target: long-tail per-utility queries ("DESCO net metering process", etc.)
   - Cover: a short, practical step list per distribution utility. High-converting long-tail.

5. **Solar for RMG / Garment Factories in Bangladesh**
   - Target: _RMG solar, garment factory solar Bangladesh_
   - Cover: brand/ESG buyer pressure, rooftop potential (CPD: ~3,500–4,000 MWp industrial —
     _cite_), net metering, compliance, case for C&I. CTA → `/solutions` (RMG sector).

---

## 5. Backlinks & citations (the real top-3 driver — P3)

Ranked by effort→impact:

1. **EnfSolar installer directory** — lists ~48 Bangladesh installers; get Sustech added. Easy.
2. **Google Business Profile** (Chattogram) + **Bing Places** — do first (also §P0 of the audit).
3. **Manufacturer "find a partner / installer" pages** — Growatt, JA Solar, Jinko, Hithium,
   Atomberg, Solis, Schneider, BOSCH, Bureau Veritas. You're an authorised partner — request listing.
4. **SREDA National Solar Help Desk** — check for an empanelled/registered-vendor listing.
5. **Chittagong Chamber of Commerce & Industry (CCCI)** + **BSREA** membership pages.
6. **Earned press** — pitch your real flagship projects (WFP, CUET, Eastport 100 kWp,
   1.5 MW BESS) to pv-magazine, Taiyang News, Mercom, The Business Standard, The Financial
   Express, SolarQuarter. Each is a strong, topical backlink + brand signal.
7. **Consistent NAP** (name/address/phone) across every directory above.

---

## 6. Suggested execution order

1. **This week:** GSC + Bing + GBP (audit §P0) — unblocks re-indexing and local.
2. **Week 1–2:** Apply title/meta rewrites (§2) + local-code blocks (§3) in the CMS.
3. **Week 2–6:** Publish articles 1–3 (§4); submit EnfSolar + manufacturer listings (§5).
4. **Ongoing:** 1–2 articles/month; press outreach; collect GBP reviews; track in GSC.
