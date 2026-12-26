import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { SimpleProductCard } from "@/components/site/SimpleProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SITE_SOCIAL_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Privorn" },
      {
        name: "description",
        content: "Explore Privorn's software products: PrivoPOS, PrivoSchool and PrivoPharm.",
      },
      { property: "og:title", content: "Privorn Products" },
      {
        property: "og:description",
        content: "Software products built in-house and proven in production.",
      },
      { property: "og:url", content: `${SITE_URL}/products` },
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      { name: "twitter:title", content: "Privorn Products" },
      {
        name: "twitter:description",
        content: "Software products built in-house and proven in production.",
      },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/products` }],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <section className="border-b border-hairline pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Our products
          </p>
          <h1 className="mt-5 max-w-[18ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Built in-house, proven in the field.
          </h1>
          <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            Three systems we design, ship and support — each one intended to become part of daily
            operations, not a short-lived project.
          </p>
        </div>
      </section>

      <section className="light-section bg-primary-soft py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:px-8 xl:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 90} className="h-full">
              <SimpleProductCard product={product} heading="h2" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
