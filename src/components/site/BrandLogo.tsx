import { Link } from "@tanstack/react-router";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Privorn home"
      className={`inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${className}`}
    >
      <svg
        viewBox="0 0 36 36"
        width="32"
        height="32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4.5 19.2c0-1 .5-1.9 1.4-2.5l13-8.5c1.3-.8 3 .1 3 1.6v17.4a3 3 0 0 1-3 3H7.5a3 3 0 0 1-3-3V19.2Z"
          fill="#31C5D9"
        />
        <path
          d="M14.5 5.5a3 3 0 0 1 3-3H29a3 3 0 0 1 3 3v9.3a3 3 0 0 1-1.4 2.5l-13 8.5c-1.3.8-3-.1-3-1.6V5.5Z"
          fill="#7E57C2"
        />
      </svg>
      <span className="brand-wordmark text-[24px] leading-none">Privorn</span>
    </Link>
  );
}
