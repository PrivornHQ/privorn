import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/privorn-logo.png.asset.json";
import { products } from "@/lib/products";

const linkClass = "text-sm text-nav-muted transition-colors hover:text-primary-hover";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-nav-bg py-14 text-nav-text">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={logoAsset.url} alt="Privorn" width={150} height={26} className="h-5 w-auto" />
            <p className="mt-6 max-w-[35ch] text-sm text-nav-muted">
              An established technology firm developing proprietary software products and custom digital solutions for the
              modern enterprise.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-nav-text">Products</h4>
            <ul className="mt-4 space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h4 className="text-sm font-semibold text-nav-text">Company</h4>
              <ul className="mt-4 space-y-3">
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
            <div>
              <h4 className="text-sm font-semibold text-nav-text">Contact</h4>
              <ul className="mt-4 space-y-3 text-sm text-nav-muted">
                <li>hello@privorn.com</li>
                <li>+1 (555) 019-2840</li>
                <li>Business address, City</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-nav-muted">© 2026 Privorn Technology Solutions. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-primary-hover">
              Twitter
            </a>
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-primary-hover">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-nav-muted transition-colors hover:text-primary-hover">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
