import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/products";

const navLinkClass = "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const activeProps = { className: "text-sm font-medium text-foreground" };

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={`size-4 shrink-0 text-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight text-foreground">
            Privorn
          </Link>
          <div className="hidden md:flex md:items-center md:gap-x-8">
            <Link to="/" className={navLinkClass} activeOptions={{ exact: true }} activeProps={activeProps}>
              Home
            </Link>
            <Link to="/about" className={navLinkClass} activeProps={activeProps}>
              About
            </Link>
            <div className="relative">
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="menu"
                onClick={() => setProductsOpen((v) => !v)}
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) setProductsOpen(false);
                }}
                className={`${navLinkClass} flex items-center gap-1`}
              >
                Products
                <Chevron open={productsOpen} />
              </button>
              {productsOpen && (
                <div className="absolute left-0 top-full w-64 pt-3">
                  <div className="rounded-md border border-border bg-surface p-2 shadow-xl">
                    {products.map((p) => (
                      <Link
                        key={p.slug}
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                      >
                        {p.name}
                      </Link>
                    ))}
                    <Link
                      to="/products"
                      onClick={() => setProductsOpen(false)}
                      className="mt-1 block border-t border-hairline px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      All products
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link to="/services" className={navLinkClass} activeProps={activeProps}>
              Services
            </Link>
            <Link to="/contact" className={navLinkClass} activeProps={activeProps}>
              Contact
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Start a Project
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-sm ring-1 ring-border md:hidden"
          >
            <span className="space-y-1">
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-hairline bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            <Link to="/" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground">
              Home
            </Link>
            <Link to="/about" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground">
              About
            </Link>
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileProductsOpen}
                onClick={() => setMobileProductsOpen((v) => !v)}
                className="flex items-center justify-between py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Products
                <Chevron open={mobileProductsOpen} />
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  mobileProductsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="flex min-h-0 flex-col gap-1 border-l border-border pl-4 pt-1">
                  {products.map((p) => (
                    <Link
                      key={p.slug}
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      onClick={() => setOpen(false)}
                      className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {p.name}
                    </Link>
                  ))}
                  <Link
                    to="/products"
                    onClick={() => setOpen(false)}
                    className="py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    All products
                  </Link>
                </div>
              </div>
            </div>
            <Link to="/services" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground">
              Services
            </Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground">
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
