import { Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/logo.png";
import wordmark from "@/assets/wdlogo.png";
import { products } from "@/lib/products";

const navLinkClass =
  "link-underline inline-flex h-full items-center text-[13px] font-medium tracking-wide text-nav-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4";
const activeProps = {
  className:
    "link-underline after:scale-x-100 after:origin-left inline-flex h-full items-center text-[13px] font-medium tracking-wide text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4",
};

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={`size-3.5 shrink-0 text-current transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-full w-full"
      >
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
    <nav className="sticky top-0 z-50 border-b border-primary/10 bg-nav-bg/95 text-nav-text backdrop-blur-md">
      <div className="mx-auto grid h-[64px] max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center px-4 md:h-[70px] md:px-5 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div className="contents">
          <Link
            to="/"
            aria-label="Privorn home"
            className="flex h-full min-w-0 items-center gap-2 md:gap-2.5"
          >
            <img
              src={logo}
              alt=""
              width={150}
              height={26}
              className="logo-on-light h-5 w-5 shrink-0 object-contain"
            />
            <img
              src={wordmark}
              alt="Privorn"
              width={1280}
              height={256}
              className="logo-on-light h-6 w-auto object-contain"
            />
          </Link>
          <div className="hidden h-full items-center justify-center gap-x-7 lg:flex">
            <Link
              to="/"
              className={navLinkClass}
              activeOptions={{ exact: true }}
              activeProps={activeProps}
            >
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
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget))
                    setProductsOpen(false);
                }}
                className={`${navLinkClass} flex items-center gap-1.5`}
              >
                Products
                <Chevron open={productsOpen} />
              </button>
              {productsOpen && (
                <div className="absolute left-0 top-full w-72 pt-4">
                  <div className="animate-in fade-in slide-in-from-top-1 overflow-hidden rounded-sm border border-primary/10 bg-surface p-1.5 shadow-[0_20px_50px_-30px_rgb(126_87_194_/_28%)] duration-200">
                    {products.map((p) => (
                      <Link
                        key={p.slug}
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-sm px-3.5 py-3 text-sm text-nav-muted transition-colors hover:bg-primary/5 hover:text-primary"
                      >
                        <span className="block font-medium text-nav-text">{p.name}</span>
                        <span className="mt-0.5 block text-xs text-nav-muted">{p.category}</span>
                      </Link>
                    ))}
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
        <div className="flex items-center justify-self-end gap-2">
          <Link
            to="/contact"
            className="btn-cta inline-flex min-h-10 items-center rounded-lg bg-primary px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:px-4 sm:tracking-[0.14em]"
          >
            Get Started
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-lg text-nav-text transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:hidden"
          >
            {open ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <span className="space-y-1.5">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>
      {open && (
        <div className="animate-in fade-in slide-in-from-top-2 border-t border-primary/10 bg-nav-bg duration-200 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-sm py-2.5 text-base text-nav-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="rounded-sm py-2.5 text-base text-nav-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              About
            </Link>
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileProductsOpen}
                onClick={() => setMobileProductsOpen((v) => !v)}
                className="flex items-center justify-between rounded-sm py-2.5 text-left text-base font-medium text-nav-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Products
                <Chevron open={mobileProductsOpen} />
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  mobileProductsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="flex min-h-0 flex-col gap-1 border-l border-primary/20 pl-4 pt-1">
                  {products.map((p) => (
                    <Link
                      key={p.slug}
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      onClick={() => setOpen(false)}
                      className="rounded-sm py-2.5 text-base text-nav-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              to="/services"
              onClick={() => setOpen(false)}
              className="rounded-sm py-2.5 text-base text-nav-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="rounded-sm py-2.5 text-base text-nav-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Contact
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-cta mt-3 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
