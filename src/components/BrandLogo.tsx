import * as React from "react";

export function BrandLogo({ className = "h-8 w-8 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label="DeployOrg">
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <g fill="none" className="stroke-primary-foreground" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 10.5h5a4 4 0 0 1 4 4v3a4 4 0 0 0 4 4h2" />
        <path d="M20.5 18.5l3 3-3 3" />
      </g>
      <circle cx="8.5" cy="10.5" r="2.1" className="fill-primary-foreground" />
    </svg>
  );
}

export function BrandWordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandLogo />
      <span className="whitespace-nowrap text-sm font-bold tracking-tight text-foreground">DeployOrg</span>
    </span>
  );
}
