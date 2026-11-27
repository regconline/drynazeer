import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, CalendarCheck, Clock, Footprints, HeartHandshake, MapPin, MessagesSquare, Phone,
  ShieldCheck, Users, Ear, Search, ClipboardList, RefreshCcw, CreditCard, CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { ServiceIcon } from "@/components/ServiceIcon";
import { MapEmbed } from "@/components/MapEmbed";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroMotion } from "@/components/HeroMotion";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink, directionsLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "General Practitioner in Havenside, Durban",
  description:
    "Dr Y Nazeer (MBBS, Dip PEC (SA)) — General Practitioner at 32 Haven Side, Durban, serving Havenside and Chatsworth. Walk-ins welcome, medical aids accepted. Mon–Fri 09:00–18:00.",
  path: "/",
});

const why = [
  { icon: Footprints, title: "Walk-ins welcome", text: "No appointment? You're welcome to walk in during opening hours." },
  { icon: CreditCard, title: "Medical aids accepted", text: "We accept medical aid. Contact us to confirm your scheme and plan." },
  { icon: Clock, title: "Weekday & weekend access", text: "Open Monday to Friday 09:00–18:00, and open on weekends." },
  { icon: Users, title: "Care for the whole family", text: "Consultations for adults, women and children under one roof." },
  { icon: MessagesSquare, title: "Easy to reach", text: "Call, WhatsApp or book online through our patient portal." },
  { icon: MapPin, title: "Local to Havenside", text: "Conveniently located at 32 Haven Side, close to Chatsworth." },
];

const approach = [
  { icon: Ear, title: "We listen", text: "Time to explain your concerns in your own words." },
  { icon: Search, title: "We assess", text: "A careful, professional clinical assessment." },
  { icon: ClipboardList, title: "We explain", text: "Clear explanations and a plan you understand." },
  { icon: RefreshCcw, title: "We follow up", text: "Continuity of care and referral where needed." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white">
        <div aria-hidden className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-blue/[0.07] blur-3xl" />
        <div aria-hidden className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="container relative grid items-center gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <HeroMotion>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/15 bg-white px-4 py-1.5 text-[13px] font-semibold text-brand-blue shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-green" /> General Practitioner · Havenside, Durban
            </span>
            <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.05] sm:text-5xl lg:text-[4rem]">
              Quality Healthcare.
              <span className="relative block text-brand-blue">
                Personal Attention.
                <svg aria-hidden className="absolute -bottom-3 left-0 h-4 w-[78%]" viewBox="0 0 300 16" preserveAspectRatio="none">
                  <path d="M2 12C80 2 200 2 298 9" fill="none" stroke="#80D943" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="lead mt-8 max-w-xl">
              Your health is our priority. Experience professional, accessible and patient-centred healthcare at {site.name}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book-now" className="btn-primary !px-7 !py-3.5"><CalendarCheck className="h-5 w-5" />Book an Appointment</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline !px-7 !py-3.5"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" />WhatsApp Us</a>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Footprints, label: "Walk-ins Welcome" },
                { icon: ShieldCheck, label: "Medical Aids Accepted" },
                { icon: Clock, label: "Mon–Fri, 09:00–18:00" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/80 px-4 py-3 text-sm font-semibold shadow-sm backdrop-blur">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-dark"><Icon className="h-[18px] w-[18px]" /></span>
                  {label}
                </li>
              ))}
            </ul>
          </HeroMotion>

          <HeroMotion delay={0.15} className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden className="absolute -inset-4 rounded-[36px] border-2 border-dashed border-brand-blue/15" />
            <div aria-hidden className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-green/30" />
            <DoctorPortrait priority className="aspect-[4/5] shadow-lift" />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:-left-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-white"><HeartHandshake className="h-5 w-5" /></span>
              <span>
                <span className="block font-display text-[15px] font-semibold">{site.doctor}</span>
                <span className="block text-[13px] text-slate-500">{site.qualifications}</span>
              </span>
            </div>
          </HeroMotion>
        </div>
      </section>

      {/* WELCOME */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <Image src="/images/practice-signage.jpg" alt="Dr Y Nazeer General Practitioner practice signage at 32 Haven Side, Durban" fill
                sizes="(min-width: 1024px) 560px, 92vw" className="object-cover object-[50%_40%]" />
            </div>
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-brand-navy px-5 py-4 text-white shadow-lift">
              <p className="text-xs uppercase tracking-[0.14em] text-brand-green">Find us at</p>
              <p className="mt-1 font-semibold">{site.address.full}</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <span className="eyebrow">Welcome</span>
            <h2 className="h2 mt-4">Welcome to {site.name}</h2>
            <p className="lead mt-5">
              We are a community general practice in Havenside, Durban, led by {site.doctor} ({site.qualifications}). Our aim is simple: to provide
              professional, accessible and respectful healthcare for individuals and families.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Whether you need a general consultation, ongoing support for a chronic condition, care for your children, attention for a minor
              injury or a driver&apos;s, work or school medical, our practice is here to help — with or without an appointment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">About Dr Nazeer <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/services" className="btn-outline">Our services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-brand-grey">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Our Healthcare Services</span>
            <h2 className="h2 mt-4">Everyday healthcare for you and your family</h2>
            <p className="lead mt-4">The services offered at our practice, as displayed at our rooms.</p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link href={`/services#${s.slug}`} className="card group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-lift">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <ServiceIcon icon={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-brand-blue p-7 text-white">
                <div>
                  <h3 className="text-xl font-semibold text-white">Not sure what you need?</h3>
                  <p className="mt-2 leading-relaxed text-white/80">Call or WhatsApp the practice and our team will help you.</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={telLink} className="btn-green !px-5 !py-2.5"><Phone className="h-4 w-4" />Call</a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light !px-5 !py-2.5"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <Reveal>
              <span className="eyebrow">Why Choose Our Practice?</span>
              <h2 className="h2 mt-4">Accessible care, close to home</h2>
              <p className="lead mt-5">Practical things that make it easier to look after your health.</p>
              <Link href="/contact" className="btn-outline mt-8">Contact the practice</Link>
            </Reveal>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {why.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.05} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-dark"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MEET THE DOCTOR */}
      <section className="section relative overflow-hidden bg-brand-navy text-white">
        <div aria-hidden className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="container relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[400px]">
            <DoctorPortrait className="aspect-[4/5] ring-8 ring-white/5" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow !text-brand-green">Meet Dr Y Nazeer</span>
            <h2 className="h2 mt-4 !text-white">{site.doctor}</h2>
            <p className="mt-2 text-lg font-medium text-brand-green">{site.qualifications} · General Practitioner</p>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              {site.doctor} is a General Practitioner holding an MBBS degree and a Diploma in Primary Emergency Care (South Africa). Dr Nazeer
              leads the practice in Havenside with a focus on professional, approachable care for patients of all ages.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-green">Read more about Dr Nazeer <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/book-now" className="btn-ghost-light"><CalendarCheck className="h-4 w-4" />Book Now</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Patient-Focused Healthcare</span>
            <h2 className="h2 mt-4">Our approach to your care</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden h-[2px] bg-gradient-to-r from-brand-blue/20 via-brand-green to-brand-blue/20 md:block" />
            {approach.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="relative text-center">
                <li className="list-none">
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-brand-blue text-white shadow-lift">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-green-dark">Step {i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                  <p className="mx-auto mt-1.5 max-w-[220px] text-slate-600">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* BOOKING + MEDICAL AIDS */}
      <section className="section bg-brand-light">
        <div className="container grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="card p-8 md:p-10">
            <span className="eyebrow">Appointments</span>
            <h2 className="h2 mt-4">Three easy ways to see the doctor</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Link href="/book-now" className="group rounded-2xl border border-slate-100 bg-brand-light/60 p-5 transition hover:border-brand-blue/30 hover:bg-white hover:shadow-card">
                <CalendarCheck className="h-7 w-7 text-brand-blue" />
                <h3 className="mt-4 font-semibold">Book online</h3>
                <p className="mt-1 text-sm text-slate-600">Use our Navitas patient portal.</p>
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-slate-100 bg-brand-light/60 p-5 transition hover:border-brand-blue/30 hover:bg-white hover:shadow-card">
                <WhatsAppIcon className="h-7 w-7 text-[#25D366]" />
                <h3 className="mt-4 font-semibold">WhatsApp</h3>
                <p className="mt-1 text-sm text-slate-600">Message {site.whatsapp.display}.</p>
              </a>
              <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-slate-100 bg-brand-light/60 p-5 transition hover:border-brand-blue/30 hover:bg-white hover:shadow-card">
                <Footprints className="h-7 w-7 text-brand-green-dark" />
                <h3 className="mt-4 font-semibold">Walk in</h3>
                <p className="mt-1 text-sm text-slate-600">During opening hours.</p>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-2xl bg-brand-blue p-8 text-white md:p-10">
            <div aria-hidden className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
            <ShieldCheck className="h-10 w-10 text-brand-green" />
            <h2 className="mt-5 text-2xl font-semibold text-white md:text-3xl">Medical aids accepted</h2>
            <p className="mt-3 leading-relaxed text-white/80">
              We accept medical aid. Because benefits differ between schemes and plans, please contact the practice before your visit to confirm.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              {["Bring your medical aid card and ID", "Private (cash) patients are welcome to enquire"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-green" />{t}</li>
              ))}
            </ul>
            <a href={telLink} className="btn-green mt-7 !py-2.5"><Phone className="h-4 w-4" />Confirm on {site.phone.display}</a>
          </Reveal>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Practice Location</span>
            <h2 className="h2 mt-4">Visit us in Havenside</h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-blue"><MapPin className="h-5 w-5" /></span><span><span className="block font-semibold">Address</span><span className="text-slate-600">{site.address.full}</span></span></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-blue"><Clock className="h-5 w-5" /></span><span><span className="block font-semibold">Opening hours</span><span className="text-slate-600">Mon–Fri: 09:00–18:00<br />Weekends: Open — call to confirm hours</span></span></li>
              <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-blue"><Phone className="h-5 w-5" /></span><span><span className="block font-semibold">Phone &amp; WhatsApp</span><a href={telLink} className="text-slate-600 hover:text-brand-blue">{site.phone.display}</a></span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}><MapEmbed className="h-[340px] md:h-[420px]" /></Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
