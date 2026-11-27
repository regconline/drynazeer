import { Activity, Baby, HeartPulse, ShieldPlus, Stethoscope } from "lucide-react";
import type { Post } from "@/content/posts";

const map = {
  "Chronic Care": { Icon: HeartPulse, bg: "from-brand-blue to-brand-blue-dark" },
  Prevention: { Icon: ShieldPlus, bg: "from-brand-navy to-brand-blue" },
  "Women's Health": { Icon: Activity, bg: "from-[#2B78D8] to-brand-navy" },
  "Children's Health": { Icon: Baby, bg: "from-brand-blue to-[#1E8FB5]" },
  "General Health": { Icon: Stethoscope, bg: "from-brand-blue-dark to-brand-navy" },
} as const;

export function PostCover({ category, className = "aspect-[16/9]", large = false }: { category: Post["category"]; className?: string; large?: boolean }) {
  const { Icon, bg } = map[category];
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${bg} ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]">
        <defs><pattern id={`p-${category.replace(/\W/g, "")}`} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M17 11h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#fff" /></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#p-${category.replace(/\W/g, "")})`} />
      </svg>
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 34C140 6 260 6 400 30" fill="none" stroke="#80D943" strokeWidth="3" /></svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`flex items-center justify-center rounded-3xl bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-sm ${large ? "h-28 w-28" : "h-20 w-20"}`}>
          <Icon className={large ? "h-14 w-14" : "h-10 w-10"} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
