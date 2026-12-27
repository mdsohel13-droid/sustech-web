/**
 * apply-seo-content.ts — one-time SEO content pass for the live DB.
 *
 * It does two safe, idempotent things:
 *   1. Sets a geo + commercial-intent `seo.title` and `seo.description` on each
 *      service — ONLY where the admin hasn't already set one (never clobbers an
 *      edit made in /admin). The service page prefers `service.seo.title` over the
 *      generic "<Title> · Sustech Technology Ltd" fallback.
 *   2. Seeds three knowledge-hub articles as DRAFTS (title, body, FAQ, SEO
 *      pre-filled). They are drafts on purpose: the `articles` collection enforces
 *      sourced citations + a content lint at PUBLISH time, so an editor reviews
 *      each draft, adds the citation(s) the category requires, and clicks Publish.
 *      Re-running never duplicates (skips a slug that already exists).
 *
 * Rationale + the title/meta rewrites: marketing/seo-content-execution-pack.md.
 *
 * Usage (where DATABASE_URI points at the target DB — e.g. on the VPS):
 *   pnpm apply:seo-content
 *   # then rebuild + restart so the new service titles render:
 *   #   pnpm build && pm2 restart sustech-web --update-env
 *   # the article drafts appear in /admin → Articles for review + publish.
 */
import "./load-env";
import { getPayload } from "payload";
import type { Payload } from "payload";
import config from "../../payload.config";
import type { Service } from "../../payload-types";
import { doc, para, heading, bullets, txt } from "./lexical";

type ServiceSeo = NonNullable<Service["seo"]>;

/** slug → geo + intent title/description. Applied only where seo is empty. */
const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "solar-renewable": {
    title: "Industrial & Commercial Solar EPC in Bangladesh (On-grid, Net Metering) | Sustech",
    description:
      "Turnkey rooftop & ground-mount solar EPC for factories and commercial sites across Bangladesh — on-grid net metering, off-grid and hybrid. Request a free consultation.",
  },
  "bess-storage": {
    title: "Battery Energy Storage Systems (BESS / LiFePO4) in Bangladesh | Sustech",
    description:
      "LiFePO4 battery energy storage (BESS) for industry and commerce in Bangladesh — backup, peak-shaving and solar-plus-storage, engineered and installed end to end.",
  },
  "lps-earthing": {
    title: "Lightning Protection & Earthing in Bangladesh — IEC 62305 / BNBC 2020 | Sustech",
    description:
      "Lightning protection and earthing for factories in Bangladesh — risk assessment and design to IEC 62305 and BNBC 2020, with earth testing and DIFE-ready documentation.",
  },
  "electrical-epc": {
    title: "Industrial Electrical EPC Contractor in Bangladesh | Sustech",
    description:
      "Industrial electrical EPC in Bangladesh — LV/MV distribution, panels, cabling and installation, designed, built and commissioned by one accountable engineering team.",
  },
  "substation-hv": {
    title: "Substation & HT/LT Switchgear Contractor in Bangladesh | Sustech",
    description:
      "Substation and HT/LT switchgear EPC in Bangladesh — transformers, PFI, panels and protection, from design to commissioning for industrial and commercial sites.",
  },
  "inspection-testing": {
    title: "Electrical Testing, Inspection & DIFE Compliance in Bangladesh | Sustech",
    description:
      "Independent electrical testing, inspection and compliance auditing in Bangladesh — earth resistance, protection and safety checks with clear, DIFE-ready reports.",
  },
  "fire-safety": {
    title: "Fire Detection & Public Address (PA) Systems in Bangladesh | Sustech",
    description:
      "Fire detection, alarm and public-address (PA) systems for factories and commercial buildings in Bangladesh — designed, installed and commissioned to standard.",
  },
  "industrial-lighting": {
    title: "Industrial LED & High-bay Lighting in Bangladesh | Sustech",
    description:
      "Energy-efficient industrial LED and high-bay lighting for factories and warehouses in Bangladesh — lighting design, supply and installation by one team.",
  },
  "energy-saving-fans": {
    title: "Energy-efficient BLDC Industrial Fans (Atomberg) in Bangladesh | Sustech",
    description:
      "Energy-saving BLDC fans for factories, offices and commercial spaces in Bangladesh — lower running cost than conventional fans, supplied and installed by Sustech.",
  },
  "training-safety": {
    title: "Workplace Electrical Safety Training in Bangladesh | Sustech",
    description:
      "Workplace electrical and occupational safety training in Bangladesh — practical, standards-aligned courses that help industrial teams work safely and stay compliant.",
  },
  "data-center-solutions": {
    title: "Data Center & Server Room Solutions in Bangladesh | Sustech",
    description:
      "Turnkey data centers and server rooms in Bangladesh — power, cooling, earthing, fire and IT fit-out engineered to N, N+1 or 2N redundancy by one accountable team.",
  },
  "it-solutions": {
    title: "IT, Networking & Smart Building Solutions in Bangladesh | Sustech",
    description:
      "Structured cabling, networking, CCTV, access control and managed IT in Bangladesh — the ICT backbone, delivered by the same team that builds your power.",
  },
  "lighting-distribution": {
    title: "Lighting & Electrical Distribution Supply in Bangladesh | Sustech",
    description:
      "Lighting, switchgear and electrical distribution products in Bangladesh — manufacturer-certified supply for industrial, commercial and institutional projects.",
  },
};

interface ArticleSeed {
  slug: string;
  title: string;
  author: string;
  category: string;
  excerpt: string;
  body: ReturnType<typeof doc>;
  faq: { question: string; answer: string }[];
  seo: { title: string; description: string };
}

const ARTICLES: ArticleSeed[] = [
  {
    slug: "rooftop-solar-net-metering-bangladesh",
    title: "Rooftop Solar Net Metering in Bangladesh: How It Works",
    author: "Sustech Engineering",
    category: "policy",
    excerpt:
      "Net metering lets a factory or commercial building offset its electricity bill with the solar power it exports to the grid. Here is how the scheme works in Bangladesh and how to apply.",
    body: doc(
      para(
        txt(
          "Net metering is the mechanism that makes a grid-tied rooftop solar system pay for itself. Your panels supply the building first; any surplus is exported to the distribution grid and credited against the energy you draw at night or on cloudy days. For industrial and commercial consumers in Bangladesh, it turns a rooftop into a long-term hedge against rising tariffs and load-shedding.",
        ),
      ),
      heading("h2", "How net metering works"),
      bullets(
        "Your solar system connects on the building side of the utility meter through a bidirectional (import/export) meter.",
        "Solar energy is consumed on site in real time; only the surplus is exported.",
        "Exported units are credited and netted against imported units in the billing cycle.",
      ),
      heading("h2", "Who approves it"),
      para(
        txt(
          "Applications are made to your distribution utility — BPDB, DESCO, DPDC, BREB, NESCO or WZPDCL, depending on your location — under the national net-metering framework coordinated by SREDA. The utility reviews the system size against your sanctioned load, inspects the installation and commissions the bidirectional meter.",
        ),
      ),
      heading("h2", "What to prepare"),
      bullets(
        "Your sanctioned load and recent electricity bills.",
        "Available, shade-free roof area and its structural condition.",
        "A single-line diagram and system design from a competent EPC contractor.",
        "Space for inverters, protection and the metering panel.",
      ),
      heading("h2", "Getting it right the first time"),
      para(
        txt(
          "The approval process rewards a complete, standards-compliant application. A well-engineered design — correctly sized to your sanctioned load, with proper protection, earthing and documentation — moves through utility review far more smoothly than a generic quote. Sustech handles the design, the paperwork and the grid synchronisation end to end, so your system is energised without avoidable delays.",
        ),
      ),
    ),
    faq: [
      {
        question: "Does net metering work during load-shedding?",
        answer:
          "A standard grid-tied net-metering system shuts down when the grid is down, for the safety of utility workers. If you need power during outages, a hybrid system with battery storage keeps critical loads running while still net-metering the surplus.",
      },
      {
        question: "What size system can I install?",
        answer:
          "System size is tied to your sanctioned load under the national guideline. The exact ceiling has been revised over time, so confirm the current limit with your distribution utility or ask us to check it for your connection.",
      },
      {
        question: "How long does approval take?",
        answer:
          "It varies by utility and by how complete your application is. A correctly engineered, fully documented submission is the single biggest factor in a faster approval.",
      },
    ],
    seo: {
      title: "Rooftop Solar Net Metering in Bangladesh — How It Works | Sustech",
      description:
        "How net metering lets factories and commercial buildings in Bangladesh offset their bill with exported solar power — how it works, who approves it, and how to apply.",
    },
  },
  {
    slug: "factory-lightning-protection-bangladesh",
    title: "Lightning Protection for Factories in Bangladesh: IEC 62305, BNBC & DIFE",
    author: "Sustech Engineering",
    category: "knowledge-explainer",
    excerpt:
      "A factory's lightning protection is only as good as its risk assessment and earthing. Here is what a compliant system looks like under IEC 62305 and the Bangladesh National Building Code.",
    body: doc(
      para(
        txt(
          "Bangladesh sees some of the highest lightning-strike densities in the world, and an industrial site concentrates exactly what lightning threatens: people, tall structures, stored material and sensitive electronics. A compliant lightning protection system (LPS) is both a safety requirement and, increasingly, a condition of factory approval.",
        ),
      ),
      heading("h2", "Start with a risk assessment"),
      para(
        txt(
          "IEC 62305 — the international standard for lightning protection — begins with a structured risk assessment that weighs strike probability against the value at risk. The outcome sets the protection level (LPL I–IV) and therefore how dense the air-termination and down-conductor network must be. Designing without this step either under-protects the site or wastes money.",
        ),
      ),
      heading("h2", "What a complete system includes"),
      bullets(
        "Air termination — rods, meshes or catenary conductors that intercept the strike.",
        "Down conductors that carry the current to earth by the shortest, safest path.",
        "A low-impedance earth-termination network, bonded to the building's main earth.",
        "Surge protection devices (SPDs) that stop the transient reaching sensitive equipment.",
        "Equipotential bonding so no dangerous voltage differences appear during a strike.",
      ),
      heading("h2", "Local compliance: BNBC 2020 and DIFE"),
      para(
        txt(
          "International standards are the engineering baseline, but a Bangladeshi factory is approved against local rules. The Bangladesh National Building Code (BNBC 2020), Part 8, covers lightning protection requirements, and the Department of Inspection for Factories and Establishments (DIFE) expects evidence of a compliant, tested system as part of factory safety approval. A design that cites both the international standard and the local code is far easier to get signed off.",
        ),
      ),
      heading("h2", "Testing and documentation"),
      para(
        txt(
          "Protection that is never measured cannot be trusted. Earth resistance should be tested at commissioning and periodically thereafter, with results recorded. Sustech designs to IEC 62305 and BNBC, installs the full system, and hands over the test results and documentation your safety file needs.",
        ),
      ),
    ),
    faq: [
      {
        question: "Is lightning protection mandatory for factories in Bangladesh?",
        answer:
          "Lightning protection is addressed by the Bangladesh National Building Code and is expected as part of factory safety compliance. The specific requirement depends on the structure and its risk assessment — which is exactly why the assessment comes first.",
      },
      {
        question: "How often should the earthing be tested?",
        answer:
          "Earth resistance should be measured at commissioning and re-tested periodically, as soil and connections change over time. Keeping dated test records is part of a defensible safety file.",
      },
      {
        question: "Can you retrofit protection on an existing factory?",
        answer:
          "Yes. We assess the existing structure and earthing, identify the gaps against IEC 62305 and BNBC, and add air termination, down conductors, SPDs and bonding as needed.",
      },
    ],
    seo: {
      title: "Lightning Protection for Factories in Bangladesh (IEC 62305 / BNBC) | Sustech",
      description:
        "What a compliant factory lightning protection system looks like in Bangladesh — IEC 62305 risk assessment, earthing, surge protection, and BNBC 2020 / DIFE compliance.",
    },
  },
  {
    slug: "industrial-solar-roi-payback-bangladesh",
    title: "Industrial Solar in Bangladesh: Understanding ROI and Payback",
    author: "Sustech Engineering",
    category: "finance",
    excerpt:
      "What actually drives the payback on an industrial rooftop solar system in Bangladesh — and the ownership models that change the numbers.",
    body: doc(
      para(
        txt(
          "For most factories, rooftop solar is an energy-cost decision before it is an environmental one. The economics turn on a few variables, and understanding them helps a buyer compare quotes on substance rather than headline price.",
        ),
      ),
      heading("h2", "What drives the payback"),
      bullets(
        "Your current electricity tariff — the higher it is, the faster solar pays back.",
        "How much of the generation you consume on site versus export under net metering.",
        "The quality and yield of the system — good engineering produces more units per installed kW over its life.",
        "The ownership and financing model you choose.",
      ),
      heading("h2", "Ownership models"),
      para(
        txt(
          "The same roof can be financed in very different ways, and each changes the cash flow:",
        ),
      ),
      bullets(
        "CAPEX — you own the system outright and keep all the savings; the fastest long-run return, with upfront investment.",
        "OPEX / PPA — a developer funds and owns the system and you buy the solar energy at an agreed rate, usually below the grid tariff, with little or no upfront cost.",
        "Rooftop lease — you lease your roof to a developer; the lightest-touch option.",
      ),
      heading("h2", "Financing"),
      para(
        txt(
          "Soft-loan facilities for renewable energy have been available in Bangladesh through institutions such as IDCOL, and commercial green-financing lines also exist. Terms change, so the financing picture should be confirmed at the time you build your business case.",
        ),
      ),
      heading("h2", "Build the case on real numbers"),
      para(
        txt(
          "A credible payback estimate comes from your own tariff, roof and load profile — not a generic rule of thumb. Sustech prepares a site-specific model so you can see the expected generation, savings and payback for your facility before you commit.",
        ),
      ),
    ),
    faq: [
      {
        question: "What payback period is realistic?",
        answer:
          "It depends on your tariff, consumption pattern and ownership model, so a responsible answer needs your actual figures. We build a site-specific model rather than quoting a generic number.",
      },
      {
        question: "Do I need to invest upfront?",
        answer:
          "Not necessarily. Under an OPEX/PPA or rooftop-lease model a developer funds the system and you pay for the energy or lease the roof, which removes most of the upfront cost.",
      },
      {
        question: "How long does an industrial solar system last?",
        answer:
          "Quality PV modules are typically warranted for decades of production, with inverters replaced once or twice over that life. Good engineering and maintenance protect the long-term yield the business case depends on.",
      },
    ],
    seo: {
      title: "Industrial Solar ROI & Payback in Bangladesh | Sustech",
      description:
        "What drives the payback on industrial rooftop solar in Bangladesh — tariffs, net metering, system quality and the CAPEX, OPEX/PPA and lease ownership models.",
    },
  },
];

/** 1) Set service seo.title/description where the admin hasn't set one. */
async function applyServiceSeo(payload: Payload): Promise<void> {
  let updated = 0;
  for (const [slug, def] of Object.entries(SERVICE_SEO)) {
    const found = await payload.find({
      collection: "services",
      where: { slug: { equals: slug } },
      limit: 1,
    });
    const svc = found.docs[0];
    if (!svc) {
      payload.logger.warn(`apply-seo-content: no service for slug "${slug}" — skipped.`);
      continue;
    }
    const seo: ServiceSeo = { ...(svc.seo ?? {}) };
    let changed = false;
    if (!seo.title) {
      seo.title = def.title;
      changed = true;
    }
    if (!seo.description) {
      seo.description = def.description;
      changed = true;
    }
    if (changed) {
      await payload.update({ collection: "services", id: svc.id, data: { seo } });
      updated += 1;
      payload.logger.info(`apply-seo-content: set SEO on service "${slug}".`);
    }
  }
  payload.logger.info(`apply-seo-content: service SEO applied to ${updated} service(s).`);
}

/** 2) Seed knowledge articles as drafts (idempotent by slug). */
async function applyArticleDrafts(payload: Payload): Promise<void> {
  let created = 0;
  for (const a of ARTICLES) {
    const found = await payload.find({
      collection: "articles",
      where: { slug: { equals: a.slug } },
      limit: 1,
      draft: true,
    });
    if (found.docs[0]) {
      payload.logger.info(`apply-seo-content: article "${a.slug}" already exists — skipped.`);
      continue;
    }
    await payload.create({
      collection: "articles",
      draft: true,
      data: {
        title: a.title,
        slug: a.slug,
        author: a.author,
        publishedDate: new Date().toISOString(),
        category: a.category,
        excerpt: a.excerpt,
        body: a.body,
        faq: a.faq,
        seo: a.seo,
        _status: "draft",
      },
    });
    created += 1;
    payload.logger.info(`apply-seo-content: created draft article "${a.slug}".`);
  }
  payload.logger.info(
    `apply-seo-content: ${created} article draft(s) created. Review, add citations, and publish in /admin.`,
  );
}

async function main(): Promise<void> {
  const payload = await getPayload({ config });
  await applyServiceSeo(payload);
  await applyArticleDrafts(payload);
  payload.logger.info("apply-seo-content: done.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
