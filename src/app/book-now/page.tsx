import { ExternalLink, Footprints, LockKeyhole, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BookingDemo } from "@/components/BookingDemo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { navitas, site, telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book an Appointment — Patient Portal",
  description: "Book an appointment with Dr Y Nazeer, General Practitioner in Havenside, Durban, through the practice's Navitas patient portal, WhatsApp or by phone. Walk-ins welcome.",
  path: "/book-now",
});

export default function BookNowPage() {
  const hasPortal = Boolean(navitas.portalUrl);
  return (
    <>
      <PageHero crumb="Book Now" eyebrow="Book an Appointment" title="Book your visit online" intro="Our practice uses the Navitas patient management system. Launch the secure patient portal to book, or contact us directly." />

      <section className="container pb-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-brand-blue p-8 text-white md:p-12">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div aria-hidden className="absolute -bottom-20 right-24 h-56 w-56 rounded-full bg-brand-green/25 blur-2xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider"><LockKeyhole className="h-3.5 w-3.5" />Official patient portal</span>
            <h2 className="relative mt-5 text-3xl font-semibold text-white md:text-4xl">Navitas Patient Portal</h2>
            <p className="relative mt-4 max-w-lg text-lg text-white/80">
              Use the practice&apos;s existing booking system to request an appointment. The portal opens securely on the Navitas website in a new tab.
            </p>
            {hasPortal ? (
              <a href={navitas.portalUrl} target="_blank" rel="noopener noreferrer" className="btn-green relative mt-8 !px-8 !py-4 text-base">
                Launch Patient Portal <ExternalLink className="h-5 w-5" />
              </a>
            ) : (
              <div className="relative mt-8 max-w-lg rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
                <p className="font-semibold">Online booking is being set up.</p>
                <p className="mt-1 text-sm text-white/80">Until the portal link is live, please book by WhatsApp or phone — or simply walk in.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={whatsappLink("Hello Dr Nazeer, I would like to make an appointment.")} target="_blank" rel="noopener noreferrer" className="btn-green !py-2.5"><WhatsAppIcon className="h-4 w-4" />Book via WhatsApp</a>
                  <a href={telLink} className="btn-ghost-light !py-2.5"><Phone className="h-4 w-4" />{site.phone.display}</a>
                </div>
              </div>
            )}
            <ul className="relative mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-green" />Secure connection</li>
              <li className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-brand-green" />Works on mobile</li>
            </ul>
          </div>
          <div className="card flex flex-col gap-6 p-8">
            <div>
              <h2 className="text-xl font-semibold">Prefer another way?</h2>
              <p className="mt-2 text-slate-600">You can also book or enquire directly with the practice.</p>
            </div>
            <div className="space-y-3">
              <a href={whatsappLink("Hello Dr Nazeer, I would like to make an appointment.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-brand-blue/30 hover:bg-brand-light">
                <WhatsAppIcon className="h-7 w-7 text-[#25D366]" /><span><span className="block font-semibold">WhatsApp</span><span className="text-sm text-slate-500">{site.whatsapp.display}</span></span>
              </a>
              <a href={telLink} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-brand-blue/30 hover:bg-brand-light">
                <Phone className="h-7 w-7 text-brand-blue" /><span><span className="block font-semibold">Call the practice</span><span className="text-sm text-slate-500">{site.phone.display}</span></span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
                <Footprints className="h-7 w-7 text-brand-green-dark" /><span><span className="block font-semibold">Walk in</span><span className="text-sm text-slate-500">Mon–Fri 09:00–18:00 · Weekends open</span></span>
              </div>
            </div>
          </div>
        </Reveal>

        {hasPortal && navitas.allowIframe && (
          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-[28px] border border-slate-200 shadow-card">
              <iframe src={navitas.portalUrl} title="Navitas patient portal" className="h-[760px] w-full border-0" loading="lazy" allow="clipboard-write" />
            </div>
          </Reveal>
        )}
      </section>

      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">How it works</span>
            <h2 className="h2 mt-4">Preview the booking experience</h2>
            <p className="lead mt-4">Try this interactive walkthrough to see the steps involved. It is a demonstration only and is separate from the real patient portal.</p>
          </Reveal>
          <Reveal className="mx-auto mt-12 max-w-4xl"><BookingDemo /></Reveal>
        </div>
      </section>
    </>
  );
}
