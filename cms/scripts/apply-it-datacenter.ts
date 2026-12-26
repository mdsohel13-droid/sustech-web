/**
 * apply-it-datacenter.ts — add two flagship service lines: Data-Center Solutions
 * and IT Solutions. Mirrors the definitions that also live in seed.ts (the ongoing
 * source of truth); this is the safe one-time apply for an existing / live DB.
 *
 * It:
 *   1. Inserts the two services near the top of the service order (flagship rank),
 *      shifting existing services down once (idempotent — only on first create).
 *   2. Adds them to the Navigation global: two top-level header tabs, pinned to the
 *      top of the Services mega-menu, and the footer Services column.
 *
 * Requires the 'datacenter' and 'it' icon enum values
 * (migration 20261219_200000_service_icon_it_datacenter).
 *
 * Usage (where DATABASE_URI points at the target DB — e.g. on the VPS):
 *   pnpm migrate              # adds the enum values (or run the ALTER TYPE directly)
 *   pnpm apply:it-datacenter  # then this
 *   # rebuild + restart so the new /services/* pages and nav render
 */
import "./load-env";
import path from "node:path";
import { getPayload } from "payload";
import type { Payload } from "payload";
import config from "../../payload.config";
import { doc, para, heading, bullets, txt, customLink } from "./lexical";

/** One committed hero image per flagship service (CMS-owned; admin can swap any time). */
const SERVICE_HEROES: Record<string, { alt: string; file: string }> = {
  "data-center-solutions": {
    alt: "A modern enterprise data center cold aisle — rows of server racks lit with blue LED accent lighting",
    file: "cms/seed-assets/service-data-center-solutions.jpg",
  },
  "it-solutions": {
    alt: "A network rack with neatly organised blue and white structured cabling, switches and patch panels",
    file: "cms/seed-assets/service-it-solutions.jpg",
  },
};

const DATA_CENTER = {
  base: {
    slug: "data-center-solutions",
    title: "Data-Center Solutions",
    icon: "datacenter" as const,
    order: 3,
    summary:
      "Turnkey data centers and server rooms — power, cooling, earthing, fire and IT fit-out — engineered to the redundancy your uptime demands (N, N+1, 2N) by one accountable team.",
  },
  detail: {
    scope: doc(
      para(
        txt(
          "A data center is judged on the day something fails. We start from your IT load and the downtime your business can accept, then design and build the whole room around it — power, cooling, protection and the IT fit-out — so a fault or a service window never takes the floor down.",
        ),
      ),
      heading("h3", "Capacity & concept design"),
      bullets(
        "IT load study — kW per rack and total, with a three-to-five-year growth plan",
        "Floor loading, ceiling height, cable routes and aisle layout planned before racks are fixed",
        "Concept design with power, cooling and redundancy options and their trade-offs, then a detailed BOQ",
      ),
      heading("h3", "Power"),
      bullets(
        "Modular and parallel UPS systems sized to the load and runtime",
        "Dual-feed rack PDUs — metered or switched — so either power path can carry the room alone",
        "Generator and automatic transfer switch coordination; LV distribution and protection",
      ),
      heading("h3", "Cooling & containment"),
      bullets(
        "Precision and in-row cooling sized to the heat load",
        "Hot-aisle / cold-aisle layout with containment",
        "Racks, cabinets and structured cabling with disciplined cable management",
      ),
      heading("h3", "Protection — our engineering core"),
      bullets(
        "Dedicated clean earthing and equipotential bonding for sensitive IT equipment",
        "Lightning protection (LPS) to IEC standards",
        "Fire detection and clean-agent suppression, with very-early-warning smoke detection",
      ),
      heading("h3", "IT fit-out, monitoring & handover"),
      bullets(
        "Rack build-out, server/storage and network equipment installation and commissioning",
        "Environmental monitoring — temperature, humidity and water-leak sensors — and per-rack power metering (DCIM/BMS)",
        "Access control and CCTV integration",
        "Load and failover testing, handover documentation, operator training and maintenance",
      ),
    ),
    standards: doc(
      para(
        txt("How much redundancy do you need? ", true),
        txt(
          "We choose it with you by asking what one hour of downtime costs the business — then design to that level, not above it.",
        ),
      ),
      bullets(
        "N — just enough for the load; maintenance means a planned shutdown. Suited to office server rooms.",
        "N+1 — one spare module or unit, so a single failure does not stop the room. Suited to head offices and hospitals.",
        "2N — two complete, separate systems; either can be serviced while the other carries the load. Suited to core banking, telecom and colocation.",
      ),
      para(
        txt(
          "Power, earthing, lightning protection and fire are engineered to IEC, BNBC and NFPA. We design to Tier-equivalent redundancy (N / N+1 / 2N) and can plan a project toward formal Uptime Institute Tier certification, which is a separate third-party process. Cooling is given the same weight as power — a room with 2N power and a single air conditioner can still go down on a hot afternoon.",
        ),
      ),
    ),
    faq: [
      {
        question: "What is the difference between a server room and a data center?",
        answer:
          "Mostly scale and what happens when something fails. A server room serves one office. A data center is built so that power and cooling can be serviced, or fail in part, without stopping the IT load.",
      },
      {
        question: "How much redundancy do we actually need?",
        answer:
          "It depends on what downtime costs you. N is enough for a room that can close at night; N+1 survives a single failure; 2N lets you service one full system while the other runs. We size it to your uptime target rather than over-building.",
      },
      {
        question: "Can you upgrade or expand a data center that is already live?",
        answer:
          "Yes. With concurrent-maintainable (N+1/2N) design we add capacity and carry out work in phases without taking the IT load down. Where the existing room does not allow it, we plan the safe switchover with you.",
      },
      {
        question: "Do you provide Uptime Institute Tier certification?",
        answer:
          "We design and build to Tier-equivalent redundancy (N / N+1 / 2N). Formal Tier certification is a separate process run by the Uptime Institute; we can engineer and document a project so it is ready for that certification if you require it.",
      },
      {
        question: "How much power and cooling does a rack need?",
        answer:
          "It is set by the IT load — the kW per rack. We size UPS, distribution and cooling to the measured or planned load per rack and the total, with headroom for your growth plan.",
      },
    ],
  },
};

const IT_SOLUTIONS = {
  base: {
    slug: "it-solutions",
    title: "IT Solutions",
    icon: "it" as const,
    order: 4,
    summary:
      "The complete ICT backbone — structured cabling, networking, surveillance, access control, server rooms and managed IT — delivered and supported by the same team that builds your power.",
  },
  detail: {
    scope: doc(
      para(
        txt(
          "Reliable IT starts with reliable power and earthing — which is where an electrical EPC firm begins. We design, install and support the low-voltage and ICT backbone of your facility as one integrated system, so there is a single accountable team for the power and the network alike.",
        ),
      ),
      heading("h3", "Structured cabling & connectivity"),
      bullets(
        "Cat6 / Cat6A copper and fiber-optic backbone — certified, tested and labelled",
        "Data-center and campus links, with disciplined pathways and cable management",
      ),
      heading("h3", "Networking"),
      bullets(
        "Switching and routing, enterprise Wi-Fi, and VLAN segmentation",
        "Firewalls, VPN and perimeter security for offices, branches and factories",
      ),
      heading("h3", "Surveillance & access control"),
      bullets(
        "IP CCTV with NVR/VMS, remote viewing and analytics",
        "Access control, intrusion detection and alarm systems, integrated with CCTV",
      ),
      heading("h3", "Server rooms & edge"),
      bullets(
        "Server-room setup — racks, UPS and power backup, cooling and environmental monitoring",
        "Edge and branch IT rooms built to the same standard as the main site",
      ),
      heading("h3", "Smart systems & managed IT"),
      bullets(
        "Low-voltage and smart-building integration — public address, intercom and BMS",
        "Managed IT — monitoring, preventive maintenance, support and annual maintenance contracts (AMC)",
      ),
    ),
    standards: doc(
      para(
        txt("One accountable team for power and IT. ", true),
        txt(
          "Most IT faults in Bangladeshi facilities trace back to power quality and earthing. Because we engineer those as part of the same scope, your network, servers and surveillance sit on infrastructure that was built to support them.",
        ),
      ),
      bullets(
        "Structured cabling installed and certified to EIA/TIA standards",
        "Electrical, earthing and lightning protection to IEC and BNBC",
        "Vendor-neutral, manufacturer-certified products supplied through authorised channels and warranty-backed",
      ),
    ),
    faq: [
      {
        question: "Why get IT infrastructure from an electrical engineering firm?",
        answer:
          "Because the reliability of a network, servers and cameras depends on clean power and proper earthing. As an EPC firm we build that foundation and the IT layer together, so you have one accountable team instead of trading blame between an electrician and an IT vendor.",
      },
      {
        question: "Do you support and maintain what you install?",
        answer:
          "Yes. Beyond installation we offer monitoring, preventive maintenance and support under annual maintenance contracts (AMC), so the system keeps performing after handover.",
      },
      {
        question: "Can you cable and network a building that is already occupied?",
        answer:
          "Yes. We plan the work in phases and cut over after hours or in stages so day-to-day operations are not interrupted.",
      },
      {
        question: "Which brands and products do you use?",
        answer:
          "We are vendor-neutral and specify the right manufacturer-certified products for your requirement and budget, supplied through authorised channels so they stay warranty-backed.",
      },
    ],
  },
};

const NEW_SERVICES = [DATA_CENTER, IT_SOLUTIONS];

/**
 * Core logic — reused by seed.ts (the source of truth) so a fresh seed produces
 * the exact same result as this one-time apply on a live DB. Idempotent.
 */
export async function applyItDatacenter(payload: Payload): Promise<void> {
  // 1) Does either new service already exist? (Controls the one-time order shift.)
  const slugs = NEW_SERVICES.map((s) => s.base.slug);
  const already = await payload.find({
    collection: "services",
    where: { slug: { in: slugs } },
    limit: 10,
    depth: 0,
  });
  const firstRun = already.docs.length === 0;

  // 2) On first run only, shift existing services with order >= 3 down by 2 so the
  //    two flagships slot in at ranks 3 and 4 (after Solar and Electrical EPC).
  if (firstRun) {
    const existing = await payload.find({ collection: "services", limit: 100, depth: 0 });
    for (const s of existing.docs) {
      const order = typeof s.order === "number" ? s.order : 99;
      if (order >= 3) {
        await payload.update({ collection: "services", id: s.id, data: { order: order + 2 } });
      }
    }
    payload.logger.info(
      "apply-it-datacenter: shifted existing services to make room at ranks 3–4.",
    );
  }

  // 3) Create or update the two flagship services.
  for (const { base, detail } of NEW_SERVICES) {
    const found = await payload.find({
      collection: "services",
      where: { slug: { equals: base.slug } },
      limit: 1,
    });
    const existing = found.docs[0];
    if (existing) {
      await payload.update({
        collection: "services",
        id: existing.id,
        data: { ...base, ...detail },
      });
      payload.logger.info(`apply-it-datacenter: updated ${base.slug}.`);
    } else {
      await payload.create({ collection: "services", data: { ...base, ...detail } });
      payload.logger.info(`apply-it-datacenter: created ${base.slug}.`);
    }
  }

  // 3b) Attach a committed hero image to each flagship (idempotent; never clobbers
  //     a hero an admin has already set in /admin).
  for (const { base } of NEW_SERVICES) {
    const hero = SERVICE_HEROES[base.slug];
    if (!hero) continue;
    const svc = (
      await payload.find({
        collection: "services",
        where: { slug: { equals: base.slug } },
        limit: 1,
        depth: 0,
      })
    ).docs[0];
    if (!svc || svc.heroImage) continue;
    const foundMedia = await payload.find({
      collection: "media",
      where: { alt: { equals: hero.alt } },
      limit: 1,
    });
    const mediaId =
      foundMedia.docs[0]?.id ??
      (
        await payload.create({
          collection: "media",
          data: { alt: hero.alt },
          filePath: path.resolve(hero.file),
        })
      ).id;
    await payload.update({ collection: "services", id: svc.id, data: { heroImage: mediaId } });
    payload.logger.info(`apply-it-datacenter: attached hero to ${base.slug}.`);
  }

  // 4) Navigation: add top-level tabs, pin to the Services mega-menu, and footer.
  const nav = await payload.findGlobal({ slug: "navigation" });
  const header = Array.isArray(nav.header) ? [...nav.header] : [];
  const hasTab = (url: string) => header.some((t) => (t as { url?: string }).url === url);

  const tabs = [
    customLink("Data-Center", "/services/data-center-solutions"),
    customLink("IT Solutions", "/services/it-solutions"),
  ].filter((t) => !hasTab(t.url));

  if (tabs.length > 0) {
    // Insert right after the "Services" tab, else append before the trailing links.
    const svcIdx = header.findIndex((t) => (t as { label?: string }).label === "Services");
    const at = svcIdx >= 0 ? svcIdx + 1 : header.length;
    header.splice(at, 0, ...tabs);
  }

  // Pin to the top of the Services dropdown children.
  const servicesTab = header.find((t) => (t as { label?: string }).label === "Services") as
    | { children?: { url?: string }[] }
    | undefined;
  if (servicesTab) {
    const children = Array.isArray(servicesTab.children) ? [...servicesTab.children] : [];
    const childHas = (url: string) => children.some((c) => c.url === url);
    const featured = [
      customLink("Data-Center Solutions", "/services/data-center-solutions", {
        description: DATA_CENTER.base.summary,
      }),
      customLink("IT Solutions", "/services/it-solutions", {
        description: IT_SOLUTIONS.base.summary,
      }),
    ].filter((c) => !childHas(c.url));
    servicesTab.children = [...featured, ...children];
  }

  // Footer Services column.
  const footerColumns = Array.isArray(nav.footerColumns) ? [...nav.footerColumns] : [];
  const footerServices = footerColumns.find(
    (c) => (c as { title?: string }).title === "Services",
  ) as { links?: { url?: string }[] } | undefined;
  if (footerServices) {
    const links = Array.isArray(footerServices.links) ? [...footerServices.links] : [];
    const linkHas = (url: string) => links.some((l) => l.url === url);
    const add = [
      customLink("Data-Center Solutions", "/services/data-center-solutions"),
      customLink("IT Solutions", "/services/it-solutions"),
    ].filter((l) => !linkHas(l.url));
    footerServices.links = [...add, ...links];
  }

  await payload.updateGlobal({
    slug: "navigation",
    data: { header, footerColumns },
  });
  payload.logger.info("apply-it-datacenter: navigation updated (tabs + dropdown + footer).");

  payload.logger.info("apply-it-datacenter: done.");
}

async function main(): Promise<void> {
  const payload = await getPayload({ config });
  await applyItDatacenter(payload);
}

// Auto-run only when executed directly (not when imported by seed.ts).
if (process.argv[1]?.includes("apply-it-datacenter")) {
  main()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
