import { RichText } from "@payloadcms/richtext-lexical/react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GridMotif } from "@/components/ui/grid-motif";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";
import { getProductBySlug } from "@/lib/payload";
import { serverUrl } from "@/lib/seo";
import type { Product } from "@/payload-types";

type RichData = ComponentProps<typeof RichText>["data"];

export const revalidate = 3600;
export const dynamicParams = true;
export const generateStaticParams = (): { slug: string }[] => [];

/** Human labels for the product `category` select (mirrors the CMS options). */
const CATEGORY_LABELS: Record<string, string> = {
  energy: "Energy efficiency",
  solar: "Solar & storage",
  lighting: "Lighting",
  safety: "Safety & fire",
  power: "Power & control",
};

function productImage(p: Product): { url: string; alt: string } | null {
  const img = p.image;
  if (!img || typeof img !== "object" || !img.url) return null;
  return { url: img.url, alt: img.alt || p.title };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  const noindex = process.env.SITE_INDEXABLE !== "true";
  const ogUrl = `/api/og?title=${encodeURIComponent(p.title)}&section=Product${p.summary ? `&description=${encodeURIComponent(p.summary.slice(0, 120))}` : ""}`;
  return {
    title: { absolute: `${p.title} · Sustech Technology Ltd` },
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      title: p.title,
      description: p.summary ?? undefined,
      url: `/products/${p.slug}`,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) notFound();

  const img = productImage(p);
  const categoryLabel = CATEGORY_LABELS[p.category] ?? null;
  const productUrl = `${serverUrl}/products/${p.slug}`;
  const absImage = img
    ? img.url.startsWith("http")
      ? img.url
      : `${serverUrl}${img.url}`
    : undefined;

  const facts = [
    p.brand && { label: "Brand", value: p.brand },
    categoryLabel && { label: "Category", value: categoryLabel },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      {/* Product schema — mirrors only confirmed visible content; no Offer/price (retail out of
          scope, CLAUDE.md §6). sameAs links the manufacturer/partner page when present. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": productUrl,
          name: p.title,
          description: p.summary,
          category: categoryLabel ?? p.category,
          url: productUrl,
          ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
          ...(absImage ? { image: absImage } : {}),
          ...(p.externalUrl ? { sameAs: p.externalUrl } : {}),
        }}
      />

      <section className="bg-ink-900 text-text-invert relative isolate overflow-hidden">
        <GridMotif tone="dark" />
        <Container className="relative py-20 md:py-28">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: p.title },
            ]}
            onDark
            className="mb-6"
          />
          <Eyebrow onDark>
            {[p.brand, categoryLabel].filter(Boolean).join(" · ") || "Product"}
          </Eyebrow>
          <h1 className="text-display mt-4 max-w-3xl font-bold text-balance">{p.title}</h1>
          {p.summary && (
            <p className="text-lede text-text-invert-soft mt-4 max-w-2xl">{p.summary}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="primary" size="lg">
              <Link href={`/request-quote?product=${encodeURIComponent(p.title)}`}>
                Request a quote
              </Link>
            </Button>
            {p.externalUrl && (
              <Button asChild variant="secondary" size="lg" onDark>
                <a href={p.externalUrl} target="_blank" rel="noopener noreferrer">
                  Manufacturer page <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </Button>
            )}
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="bg-surface-2 border-border overflow-hidden rounded-xl border">
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element -- CMS media; <img> matches existing pattern across listing/card views
              <img src={img.url} alt={img.alt} className="aspect-[3/2] w-full object-cover" />
            ) : (
              <Skeleton className="aspect-[3/2] w-full rounded-none" />
            )}
          </div>
          <div>
            {facts.length > 0 && (
              <dl className="border-border grid grid-cols-2 gap-6 border-b pb-8">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-text-soft font-mono text-xs tracking-[0.08em] uppercase">
                      {f.label}
                    </dt>
                    <dd className="text-ink-900 mt-1 font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {p.details ? (
              <div className="richtext mt-8 max-w-prose space-y-4">
                <RichText data={p.details as RichData} />
              </div>
            ) : null}
          </div>
        </div>
      </Section>
    </>
  );
}
