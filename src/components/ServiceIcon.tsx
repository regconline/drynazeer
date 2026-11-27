import { Stethoscope, HeartPulse, Baby, Bandage, ClipboardCheck } from "lucide-react";
import type { Service } from "@/lib/services";

const map = { stethoscope: Stethoscope, heartPulse: HeartPulse, users: Baby, bandage: Bandage, clipboard: ClipboardCheck };

export function ServiceIcon({ icon, className = "h-6 w-6" }: { icon: Service["icon"]; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
}
