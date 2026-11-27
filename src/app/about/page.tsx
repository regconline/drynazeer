import Link from "next/link";
import { CalendarCheck, GraduationCap, HeartHandshake, ShieldCheck, Users, Accessibility, Lock, MessageCircleHeart, PencilLine } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Dr Y Nazeer, MBBS, Dip PEC (SA)",
  description: "Meet Dr Y Nazeer, MBBS, Dip PEC (SA) — General Practitioner in Havenside, Durban. Learn about our practice, our approach to patient care and our values.",
  path: "/about",
});

/**
 * Additional biography — leave empty until confirmed by Dr Nazeer.
 * Add paragraphs as strings, e.g. ["Dr Nazeer qualified from ...", "..."].
 * Do not publish unverified professional history.
 */
const additionalBiography: string[] = [];

const values = [
  { icon: HeartHandshake, title: "Respect & dignity", text: "Every patient is treated with courtesy, respect and compassion." },
  { icon: MessageCircleHeart, title: "Clear communication", text: "We take time to explain your health in plain language." },
  { icon: Lock, title: "Confidentiality", text: "Your personal and medical information is handled with care and privacy." },
  { icon: Accessibility, title: "Accessibility", text: "Walk-ins welcome, weekday and weekend access, and medical aids accepted." },
  { icon: Users, title: "Family-centred", text: "Care for adults, women and children in a welcoming setting." },
  { icon: ShieldCheck, title: "Professional standards", text: "Care delivered in line with professional and ethical guidelines." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Dr Nazeer" eyebrow="About the Doctor" title={`${site.doctor}`} intro="General Practitioner in Havenside, Durban — committed to professional, accessible and patient-centred healthcare." />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mx-auto max-w-[440px]">
              <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-[32px] bg-brand-green/25" />
              <DoctorPortrait priority className="relative aspect-[4/5] shadow-lift" />
            </div>
            <div className="mx-auto mt-8 max-w-[440px] rounded-2xl border border-slate-100 bg-brand-light p-6">
              <p className="font-display text-xl font-semibold">{site.doctor}</p>
              <p className="mt-1 text-brand-blue">General Practitioner</p>
              <div className="mt-4 flex items-start gap-3 border-t border-brand-blue/10 pt-4">
                <GraduationCap className="mt-0.5 h-5 w-5 text-brand-green-dark" />
                <div>
                  <p className="text-sm font-semibold">Qualifications</p>
                  <p className="text-slate-600">{site.qualifications}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">Introduction</span>
            <h2 className="h2 mt-4">A community practice built on personal attention</h2>
            <div className="prose-article mt-6">
              <p>
                <strong>{site.doctor}</strong> is a General Practitioner holding the qualifications <strong>MBBS</strong> (Bachelor of Medicine,
                Bachelor of Surgery) and <strong>Dip PEC (SA)</strong> (Diploma in Primary Emergency Care, South Africa).
              </p>
              <p>
                {site.name} is located at {site.address.full}, serving patients from Havenside and surrounding communities, including Chatsworth.
                The practice offers general consultations, chronic disease management, women&apos;s and children&apos;s health, minor procedures and
                wound care, and driver&apos;s, work and school medicals.
              </p>
              <h3>Our approach to patient care</h3>
              <p>
                Good healthcare starts with listening. Dr Nazeer aims to give every patient the time to explain their concerns, a careful clinical
                assessment and a clear explanation of the next steps — including referral to other healthcare providers where appropriate.
              </p>
              <h3>Our commitment to accessible, quality healthcare</h3>
              <p>
                We want seeing a doctor to be straightforward. That is why we welcome walk-ins, accept medical aids, are open on weekdays and
                weekends, and make it easy to reach us by phone, WhatsApp or our online patient portal.
              </p>
              {additionalBiography.length > 0 && (
                <>
                  <h3>Professional background</h3>
                  {additionalBiography.map((p) => <p key={p}>{p}</p>)}
                </>
              )}
            </div>
            {additionalBiography.length === 0 && (
              <div className="mt-6 flex gap-3 rounded-2xl border border-dashed border-brand-blue/25 bg-brand-light/50 p-5 text-sm text-slate-600">
                <PencilLine className="h-5 w-5 shrink-0 text-brand-blue" />
                <p>Further biography details will be added here once confirmed by Dr Nazeer.</p>
              </div>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/book-now" className="btn-primary"><CalendarCheck className="h-4 w-4" />Book an Appointment</Link>
              <Link href="/services" className="btn-outline">View services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Practice Values</span>
            <h2 className="h2 mt-4">What you can expect from us</h2>
            <p className="lead mt-4">The values that shape every patient&apos;s experience at our practice.</p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05} className="card p-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24" />
      <CtaBand title="We look forward to welcoming you" />
    </>
  );
}
