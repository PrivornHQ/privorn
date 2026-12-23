import { Link } from "@tanstack/react-router";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Privorn home"
      className={`inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${className}`}
    >
      <img
        src="/favicon.png"
        alt=""
        width={512}
        height={512}
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      />
      <span className="brand-wordmark">
        <span>Privorn</span>
        <span className="brand-wordmark-dot" aria-hidden="true" />
      </span>
    </Link>
  );
}
