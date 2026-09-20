import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import wordmark from "@/assets/wdlogo.png";
import { products } from "@/lib/products";

const linkClass = "text-sm text-nav-muted transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-primary/15 bg-footer-bg text-nav-text">
      <span
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 45%, transparent), transparent)",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 border-b border-primary/10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Privorn home" className="inline-flex items-center gap-2.5">
              <img
                src={logo}
                alt=""
                width={150}
                height={26}
                className="logo-on-light h-5 w-5 object-contain"
              />
              <img
                src={wordmark}
                alt="Privorn"
                width={1280}
                height={256}
                className="logo-on-light h-[24px] w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-[36ch] text-sm leading-relaxed text-nav-muted">
              Software products and custom digital systems for organizations ready to operate with
              more clarity.
            </p>
            <Link
              to="/contact"
              className="btn-cta mt-7 inline-flex items-center rounded-sm bg-primary px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary-hover"
            >
              Start a project
            </Link>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Products
            </h4>
            <ul className="mt-5 space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/about" className={linkClass}>
                  About us
                </Link>
              </li>
              <li>
                <Link to="/services" className={linkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-nav-muted">
              <li>
                <a href="mailto:hello@privorn.com" className="transition-colors hover:text-primary">
                  hello@privorn.com
                </a>
              </li>
              <li>
                <a href="tel:+233592787726" className="transition-colors hover:text-primary">
                  +233 (59) 278-7726
                </a>
              </li>
              <li>Nungua, Accra</li>
            </ul>
            <h4 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Follow
            </h4>
            <div className="mt-5 flex gap-5">
              <a href="#" className="text-sm text-nav-muted transition-colors hover:text-primary">
                LinkedIn
              </a>
              <a href="#" className="text-sm text-nav-muted transition-colors hover:text-primary">
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 py-6 text-xs text-nav-muted md:flex-row md:items-center">
          <p>© 2026 Privorn. All rights reserved.</p>
          <p>Independent software, thoughtfully built.</p>
        </div>
      </div>
    </footer>
  );
}
