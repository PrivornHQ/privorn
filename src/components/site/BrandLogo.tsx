import { Link } from "@tanstack/react-router";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Privorn home"
      className={`inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${className}`}
    >
      <svg
        viewBox="0 0 32 40"
        width="30"
        height="38"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M1.5 19.1c0-1.1.6-2.1 1.5-2.7l12.1-7.7c2-1.2 4.5.2 4.5 2.5v24.1a3.1 3.1 0 0 1-3.1 3.1H4.6a3.1 3.1 0 0 1-3.1-3.1V19.1Z"
          fill="var(--cyan)"
        />
        <path
          d="M10.2 3.4a3 3 0 0 1 3-3h15.1a3 3 0 0 1 3 3v13.1a3 3 0 0 1-1.4 2.5l-12.2 7.8a3 3 0 0 1-4.6-2.5V3.4Z"
          fill="var(--primary)"
        />
      </svg>
      <span className="brand-wordmark text-[30px] leading-none">Privorn</span>
    </Link>
  );
}
