import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1763C5" strokeWidth="2" />
      <g fill="none" stroke="#1E3F8F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M33 20 C27 22 25 30 26 42 C27 56 35 66 46 69" />
        <path d="M60 20 C66 22 68 30 67 42 C66 56 58 66 47 69" />
        <path d="M46.5 69 L46.5 74 C46.5 86 60 88 67 80 C70 76 72 72 74 70" />
      </g>
      <g fill="#1E3F8F">
        <rect x="29" y="16" width="7" height="5" rx="2.5" transform="rotate(-20 32 18)" />
        <rect x="57" y="16" width="7" height="5" rx="2.5" transform="rotate(20 61 18)" />
      </g>
      <circle cx="78" cy="64" r="8.5" fill="#172B4D" />
      <circle cx="78" cy="64" r="5" fill="#FFFFFF" />
      <circle cx="78" cy="64" r="2.4" fill="#172B4D" />
      <path d="M42 28 h9 v9 h9 v9 h-9 v9 h-9 v-9 h-9 v-9 h9 z" fill="#80D943" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <LogoMark className="h-11 w-11 shrink-0 drop-shadow-sm transition-transform duration-300 group-hover:rotate-[-6deg]" />
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-bold tracking-tight ${light ? "text-white" : "text-brand-blue"}`}>
          Dr Y Nazeer
        </span>
        <span className={`mt-1 block text-[11.5px] font-semibold uppercase tracking-[0.16em] ${light ? "text-brand-green" : "text-brand-green-dark"}`}>
          General Practitioner
        </span>
      </span>
    </Link>
  );
}
