import Link from "next/link";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { directionsLink, navLinks, site, telLink, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-brand-navy text-white/75">
      <svg className="absolute -top-px left-0 w-full text-white" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1440v8C1100 40 600 40 0 12z" fill="currentColor" />
        <path d="M0 12C600 40 1100 40 1440 8" fill="none" stroke="#80D943" strokeWidth="3" />
      </svg>
      <div className="container grid gap-12 pb-12 pt-24 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm leading-relaxed">
            Professional, accessible and patient-centred general practice in Havenside, Durban. {site.doctor}, {site.qualifications}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[13px]">
            <span className="rounded-full border border-white/15 px-3 py-1">Walk-ins Welcome</span>
            <span className="rounded-full border border-white/15 px-3 py-1">Medical Aids Accepted</span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Navigate</h3>
          <ul className="mt-5 space-y-3">
            {[...navLinks, { href: "/book-now", label: "Book Now" }].map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-brand-green">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Services</h3>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="hover:text-brand-green">{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Visit &amp; Contact</h3>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />{site.address.full}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" /><a href={telLink} className="hover:text-white">{site.phone.display}</a></li>
            <li className="flex gap-3"><WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {site.whatsapp.display}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" /><span>Mon–Fri: 09:00–18:00<br />Weekends: Open (call to confirm hours)</span></li>
            <li><a href={directionsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand-green hover:text-white"><Navigation className="h-4 w-4" />Get directions</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="max-w-xl md:text-center">Information on this website is general and does not replace a consultation. In an emergency, call 10177 or 112.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
