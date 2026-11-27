import Link from "next/link";
import { CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { services } from "@/lib/services";
import { telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services — Consultations, Chronic Care, Medicals",
  description: "General consultations, chronic disease management, women's and children's health, minor procedures and wound care, and driver's, work and school medicals in Havenside, Durban.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" eyebrow="Our Services" title="Healthcare services for every stage of life" intro="The services listed below are offered at Dr Y Nazeer General Practitioner. Contact the practice if you are unsure whether we can help with your concern." />

      <section className="container -mt-2 pb-8">
        <nav aria-label="Services" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-blue hover:text-brand-blue">{s.title}</a>
          ))}
        </nav>
      </section>

      <section className="container space-y-6 pb-24">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article id={s.slug} className="card group scroll-mt-28 overflow-hidden transition-shadow duration-300 hover:shadow-lift">
              <div className="grid md:grid-cols-[280px_1fr]">
                <div className={`relative flex items-center justify-center p-10 ${i % 2 ? "bg-brand-navy" : "bg-brand-blue"}`}>
                  <div aria-hidden className="absolute bottom-0 left-0 h-1.5 w-full bg-brand-green" />
                  <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-white/50 absolute left-6 top-6">0{i + 1}</span>
                  <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 text-white ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110">
                    <ServiceIcon icon={s.icon} className="h-12 w-12" />
                  </span>
                </div>
                <div className="p-7 md:p-10">
                  <h2 className="text-2xl font-semibold md:text-[1.75rem]">{s.title}</h2>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{s.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-dark" />{p}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/book-now" className="btn-primary !py-2.5"><CalendarCheck className="h-4 w-4" />Book Now</Link>
                    <a href={whatsappLink(`Hello Dr Nazeer, I would like to enquire about ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2.5"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" />Enquire</a>
                    <a href={telLink} className="btn-outline !py-2.5"><Phone className="h-4 w-4" />Call</a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        <p className="pt-4 text-center text-sm text-slate-500">
          Services are subject to clinical assessment. This website does not provide medical advice. In an emergency, call 10177 or 112.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
