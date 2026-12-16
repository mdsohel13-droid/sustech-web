import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GridMotif } from "@/components/ui/grid-motif";
import { HoverRevealText } from "@/components/ui/hover-reveal-text";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";
import { getProducts } from "@/lib/payload";
import { listingOpenGraph, serverUrl } from "@/lib/seo";
import type { Product } from "@/payload-types";

export const revalidate = 3600;

const TITLE = "Products & Distribution";
const LEDE =
  "Engineered products Sustech supplies and installs for corporate, commercial and industrial clients across Bangladesh — energy-saving BLDC fans, solar & storage hardware, industrial lighting, and electrical safety systems from vetted global brands.";

/** Human labels for the product `category` select (mirrors the CMS options). */
const CATEGORY_LABELS: Record<string, string> = {
  energy: "Energy efficiency",
  solar: "Solar & storage",
  lighting: "Lighting",
  safety: "Safety & fire",
  power: "Power & control",
};

export function generateMetadata(): Metadata {
  const noindex = process.env.SITE_INDEXABLE !== "true";
  return {
    title: { absolute: `${TITLE} · Sustech Technology Ltd` },
    description: LEDE,
    alternates: { canonical: "/products" },
    openGraph: listingOpenGraph(TITLE, LEDE, "/products"),
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

function productImage(p: Product): { url: string; alt: string } | null {
  const img = p.image;
  if (!img || typeof img !== "object" || !img.url) return null;
  return { url: img.url, alt: img.alt || p.title };
}

function ProductCard({ p, index }: { p: Product; index: number }) {
  const img = productImage(p);
  const categoryLabel = CATEGORY_LABELS[p.category] ?? null;
  return (
    <li>
      <Reveal delay={Math.min(index, 5) * 50} className="h-full">
        <Card
          interactive
          className="group focus-within:border-brand/30 relative flex h-full flex-col overflow-hidden focus-within:-translate-y-0.5 focus-within:shadow-md"
        >
          <div className="bg-surface-2 aspect-[3/2] w-full overflow-hidden">
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element -- CMS media; <img> matches existing pattern across listing/card views
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="ease-standard h-full w-full object-cover transition-transform duration-[var(--duration-slow)] group-focus-within:scale-[1.04] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-focus-within:scale-100 motion-reduce:group-hover:scale-100"
              />
            ) : (
              <Skeleton className="h-full w-full rounded-none" />
            )}
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-text-soft font-mono text-xs tracking-[0.08em] uppercase">
              {[p.brand, categoryLabel].filter(Boolean).join(" · ")}
            </p>
            <h2 className="text-h3 text-ink-900 mt-1 font-semibold">{p.title}</h2>
            {p.summary && <HoverRevealText className="mt-3">{p.summary}</HoverRevealText>}
            <span className="text-brand mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              View product <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </div>
          <Link
            href={`/products/${p.slug}`}
            prefetch={false}
            aria-label={`${p.title} — view product`}
            className="focus-visible:outline-brand absolute inset-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
          />
        </Card>
      </Reveal>
    </li>
  );
}

export default async function ProductsIndexPage() {
  const products = await getProducts();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: LEDE,
          url: `${serverUrl}/products`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${serverUrl}/products/${p.slug}`,
              name: p.title,
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: serverUrl },
            { "@type": "ListItem", position: 2, name: TITLE, item: `${serverUrl}/products` },
          ],
        }}
      />

      <section className="bg-ink-900 text-text-invert relative isolate overflow-hidden">
        <GridMotif tone="dark" />
        <Container className="relative py-20 md:py-28">
          <Eyebrow onDark>Products &amp; distribution</Eyebrow>
          <h1 className="text-display mt-4 max-w-3xl font-bold text-balance">{TITLE}</h1>
          <p className="text-lede text-text-invert-soft mt-4 max-w-2xl">{LEDE}</p>
        </Container>
      </section>

      <Section srTitle="All products">
        {products.length === 0 ? (
          <p className="text-text-soft border-border bg-surface-2 rounded-lg border border-dashed px-6 py-12 text-center">
            Our product catalogue is being published — check back soon.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
