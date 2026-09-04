import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/privorn-logo.png.asset.json";
import { products } from "@/lib/products";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-background py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={logoAsset.url} alt="Privorn" width={150} height={26} className="h-6 w-auto" />
            <p className="mt-6 max-w-[35ch] text-sm text-muted-foreground">
              An established technology firm developing proprietary software products and custom digital solutions for the
              modern enterprise.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Products</h4>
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
              <h4 className="text-sm font-semibold text-foreground">Company</h4>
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
              <h4 className="text-sm font-semibold text-foreground">Contact</h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>hello@privorn.com</li>
                <li>+1 (555) 019-2840</li>
                <li>Business address, City</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between border-t border-hairline pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 Privorn Technology Solutions. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Twitter
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
