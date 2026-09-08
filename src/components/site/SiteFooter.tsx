import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { products } from "@/lib/products";

const linkClass = "text-sm text-nav-muted transition-colors hover:text-nav-text";

export function SiteFooter() {
  return (
    <footer className="bg-nav-bg py-14 text-nav-text">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-nav-muted">
              Privorn Technology
            </span>
          </div>
          <Link
            to="/contact"
            className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3efe6] transition-colors hover:text-white sm:inline-flex"
          >
            Start a project →
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logo} alt="" width={150} height={26} className="h-8 w-8 object-contain" />
              <span className="font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-nav-text">
                Privorn
              </span>
            </div>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-nav-muted">
              An established technology firm developing proprietary software products and custom digital solutions for the
              modern enterprise.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3efe6]">Products</h4>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3efe6]">Company</h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/about" className={linkClass}>
                  About Us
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
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3efe6]">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-nav-muted">
              <li>hello@privorn.com</li>
              <li>+1 (555) 019-2840</li>
              <li>Business address, City</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center">
          <p className="text-xs text-nav-muted">© 2026 Privorn Technology Solutions. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-nav-text">
              Twitter
            </a>
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-nav-text">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-nav-text">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
