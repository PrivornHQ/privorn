import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/privorn-logo.png.asset.json";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Privorn home"
      className={`inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${className}`}
    >
      <img
        src={logoAsset.url}
        alt=""
        width={683}
        height={900}
        className="h-8 w-auto shrink-0"
        aria-hidden="true"
      />
      <span className="brand-wordmark text-[30px] leading-none">Privorn</span>
    </Link>
  );
}
