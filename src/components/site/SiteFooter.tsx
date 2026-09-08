import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/privorn-logo.png.asset.json";
import { products } from "@/lib/products";

const linkClass = "text-sm text-white/70 transition-colors hover:text-primary-hover";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-10 text-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-3 border-b border-border pb-4">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Privorn Technology</span>
        </div>
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={logoAsset.url} alt="Privorn" width={150} height={26} className="h-6 w-auto" />
            <p className="mt-4 max-w-[35ch] text-sm text-muted-foreground">
              An established technology firm developing proprietary software products and custom digital solutions for the
              modern enterprise.
            </p>
          </div>
          <div>
            <h4 className="border-l-2 border-primary pl-3 text-sm font-semibold text-foreground">Products</h4>
            <ul className="mt-3 space-y-2">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h4 className="border-l-2 border-primary pl-3 text-sm font-semibold text-foreground">Company</h4>
              <ul className="mt-3 space-y-2">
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
              <h4 className="border-l-2 border-primary pl-3 text-sm font-semibold text-foreground">Contact</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>hello@privorn.com</li>
                <li>+1 (555) 019-2840</li>
                <li>Business address, City</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between border-t border-border pt-6 md:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 Privorn Technology Solutions. All rights reserved.</p>
          <div className="mt-3 flex gap-4 md:mt-0">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary-hover hover:underline hover:underline-offset-4">
              Twitter
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary-hover hover:underline hover:underline-offset-4">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary-hover hover:underline hover:underline-offset-4">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
