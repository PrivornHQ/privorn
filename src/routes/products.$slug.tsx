import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProductScreenshot } from "@/components/site/ProductScreenshot";
import { WorkSlideshow } from "@/components/site/WorkSlideshow";
import { getProduct } from "@/lib/products";
import { SITE_NAME, SITE_ORG_ID, SITE_SOCIAL_IMAGE_URL, SITE_URL, SITE_WEB_ID } from "@/lib/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: SITE_NAME }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const url = `${SITE_URL}/products/${params.slug}`;
    const image = product.image ? `${SITE_URL}${product.image}` : SITE_SOCIAL_IMAGE_URL;
    return {
      meta: [
        { title: `${product.name} | ${SITE_NAME}` },
        { name: "description", content: product.short },
        { property: "og:title", content: `${product.name} | ${SITE_NAME}` },
        { property: "og:description", content: product.short },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:title", content: `${product.name} | ${SITE_NAME}` },
        { name: "twitter:description", content: product.short },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: `${product.name} | ${SITE_NAME}`,
              description: product.short,
              isPartOf: { "@id": SITE_WEB_ID },
              publisher: { "@id": SITE_ORG_ID },
              primaryImageOfPage: image,
              breadcrumb: { "@id": `${url}#breadcrumb` },
              about: { "@id": `${url}#software` },
            },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "@id": `${url}#software`,
              name: product.name,
              description: product.short,
              url,
              image,
              applicationCategory: "BusinessApplication",
              publisher: { "@id": SITE_ORG_ID },
              featureList: product.features.map((feature) => feature.title),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${SITE_URL}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Products",
                  item: `${SITE_URL}/products`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: product.name,
                  item: url,
                },
              ],
            },
          ]),
        },
      ],
    };
  },

  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();

  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline pt-8 pb-14 lg:pt-10 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground ring-1 ring-border">
              <span className="size-1.5 rounded-full bg-primary" />
              {product.status}
            </span>

            <h1 className="mt-6 text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
              {product.name}
            </h1>
            <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
              {product.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Request a Demo
              </Link>
              <Link
                to="/contact"
                className="inline-flex rounded-md border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Contact Us
              </Link>
            </div>
          </div>
          {product.image ? (
            <img
              src={product.image}
              alt={`${product.name} interface`}
              width={800}
              height={512}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full rounded-lg object-cover ring-1 ring-border"
            />
          ) : (
            <div className="grid aspect-[16/10] w-full place-items-center rounded-lg bg-[linear-gradient(145deg,var(--primary-soft),var(--background))] ring-1 ring-border">
              <div className="px-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Privorn
                </p>
                <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">
                  {product.status}
                </p>
                <p className="mt-3 max-w-[28ch] text-sm leading-6 text-muted-foreground">
                  This product is currently being built.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="light-section border-b border-hairline bg-muted py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Overview
          </h2>
          <p className="mt-6 max-w-[70ch] text-pretty text-xl leading-snug text-foreground">
            {product.overview}
          </p>
        </div>
      </section>

      <section className="light-section py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Key features</h2>
          <div className="mt-12 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature.title} className="bg-surface p-10">
                <div className="mb-6 flex size-8 items-center justify-center rounded-md bg-muted text-foreground">
                  <span className="size-4 border-2 border-current rounded-sm" />
                </div>
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="light-section border-y border-hairline bg-muted py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            Product gallery
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-foreground">Screenshots</h2>
          <div className="mx-auto mt-10 max-w-5xl">
            {product.gallery && product.gallery.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-primary/15 bg-surface">
                <WorkSlideshow images={product.gallery} name={product.name} />
              </div>
            ) : (
              <div className="grid gap-5 lg:grid-cols-3">
                {product.screenshots.map((label, index) => (
                  <ProductScreenshot
                    key={label}
                    label={label}
                    className={index === 0 ? "lg:col-span-2 lg:row-span-2" : undefined}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Who it&apos;s for</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {product.audience.map((item) => (
              <div key={item.title}>
                <h3 className="font-medium text-foreground">{item.title}</h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-nav-bg py-16 text-nav-text">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-nav-text">
            Get started with {product.name}.
          </h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-lg text-nav-muted">
            Book a walkthrough with our team and see how {product.name} fits your organization.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-cta rounded-sm bg-primary px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary-hover"
            >
              Request a Demo
            </Link>
            <Link
              to="/products"
              className="btn-motion rounded-sm border border-primary/30 bg-surface px-8 py-3.5 text-[13px] font-medium text-primary hover:border-primary hover:bg-primary-light"
            >
              All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
