"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Clock, FlaskConical, RotateCcw, User } from "lucide-react";
import { LogoMark } from "./Logo";
import { services } from "@/lib/services";

const steps = ["Welcome", "Type", "Date", "Time", "Details", "Review", "Confirmed"];
const times = ["09:00", "09:30", "10:00", "10:30", "11:30", "12:00", "14:00", "14:30", "15:30", "16:00", "17:00", "17:30"];
const unavailable = new Set(["10:00", "12:00", "15:30"]);
const sample = { name: "Thandi Sample", phone: "071 000 0000", email: "thandi@example.com" };

function upcomingWeekdays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
  }
  return out;
}

export function BookingDemo() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [type, setType] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [details, setDetails] = useState(sample);
  const dates = useMemo(() => upcomingWeekdays(10), []);
  const ref = useMemo(() => "DEMO-" + Math.random().toString(36).slice(2, 7).toUpperCase(), []);

  const canNext = [true, !!type, !!date, !!time, details.name.length > 1, true, false][step];
  const go = (d: number) => { setDir(d); setStep((s) => s + d); };
  const reset = () => { setDir(-1); setStep(0); setType(""); setDate(null); setTime(""); setDetails(sample); };
  const fmt = (d: Date) => d.toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lift">
      <div className="flex items-center justify-center gap-2 bg-amber-400 px-4 py-2.5 text-center text-[13px] font-bold uppercase tracking-wider text-amber-950">
        <FlaskConical className="h-4 w-4" /> DEMO ONLY — No real appointments are booked.
      </div>
      <div className="flex items-center justify-between border-b border-slate-100 bg-brand-light px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <LogoMark className="h-9 w-9" />
          <div><p className="font-display font-semibold leading-tight">Patient Portal</p><p className="text-xs text-slate-500">Demonstration preview</p></div>
        </div>
        <p className="text-sm font-medium text-slate-500">Step {Math.min(step + 1, 7)} of 7</p>
      </div>
      <div className="h-1 bg-slate-100"><motion.div className="h-full bg-brand-green" animate={{ width: `${((step + 1) / 7) * 100}%` }} /></div>
      <ol className="hidden justify-between px-8 pt-5 md:flex" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-2 text-xs font-semibold ${i <= step ? "text-brand-blue" : "text-slate-400"}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${i < step ? "bg-brand-green text-brand-navy" : i === step ? "bg-brand-blue text-white" : "bg-slate-100"}`}>{i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}</span>{s}
          </li>
        ))}
      </ol>

      <div className="relative min-h-[380px] px-5 py-8 md:px-8">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={step} custom={dir} initial={{ opacity: 0, x: 30 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 * dir }} transition={{ duration: 0.28 }}>
            {step === 0 && (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue text-white"><CalendarDays className="h-8 w-8" /></span>
                <h3 className="mt-5 text-2xl font-semibold">Welcome to the patient portal</h3>
                <p className="mx-auto mt-2 max-w-md text-slate-600">This interactive preview shows how booking an appointment works. Everything here uses sample information and nothing is sent or saved.</p>
              </div>
            )}
            {step === 1 && (
              <div>
                <h3 className="text-xl font-semibold">Select an appointment type</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <button key={s.slug} onClick={() => setType(s.title)} className={`rounded-2xl border p-4 text-left transition ${type === s.title ? "border-brand-blue bg-brand-light ring-2 ring-brand-blue/20" : "border-slate-200 hover:border-brand-blue/40"}`}>
                      <span className="font-semibold">{s.title}</span>
                      <span className="mt-1 block text-sm text-slate-500">{s.short}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <h3 className="text-xl font-semibold">Choose an available date</h3>
                <p className="mt-1 text-sm text-slate-500">Sample dates only.</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {dates.map((d) => (
                    <button key={d.toISOString()} onClick={() => setDate(d)} className={`rounded-2xl border px-3 py-4 text-center transition ${date?.getTime() === d.getTime() ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 hover:border-brand-blue/40"}`}>
                      <span className="block text-xs uppercase opacity-70">{d.toLocaleDateString("en-ZA", { weekday: "short" })}</span>
                      <span className="block font-display text-2xl font-semibold">{d.getDate()}</span>
                      <span className="block text-xs opacity-70">{d.toLocaleDateString("en-ZA", { month: "short" })}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <h3 className="text-xl font-semibold">Select an available time</h3>
                <p className="mt-1 text-sm text-slate-500">{date && fmt(date)} · sample times</p>
                <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {times.map((t) => {
                    const off = unavailable.has(t);
                    return (
                      <button key={t} disabled={off} onClick={() => setTime(t)} className={`rounded-xl border py-3 text-sm font-semibold transition ${off ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through" : time === t ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 hover:border-brand-blue/40"}`}>{t}</button>
                    );
                  })}
                </div>
              </div>
            )}
            {step === 4 && (
              <div>
                <h3 className="text-xl font-semibold">Enter patient details</h3>
                <p className="mt-1 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Sample details are pre-filled. Please do not enter real personal information — this demo does not save or send anything.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {(["name", "phone", "email"] as const).map((k) => (
                    <label key={k} className="text-sm font-semibold capitalize">{k === "name" ? "Full name" : k}
                      <input value={details[k]} onChange={(e) => setDetails({ ...details, [k]: e.target.value })} autoComplete="off" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10" />
                    </label>
                  ))}
                </div>
              </div>
            )}
            {step === 5 && (
              <div>
                <h3 className="text-xl font-semibold">Review appointment</h3>
                <dl className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200">
                  {[["Appointment", type], ["Date", date ? fmt(date) : ""], ["Time", time], ["Patient", details.name], ["Contact", `${details.phone} · ${details.email}`], ["Practice", "Dr Y Nazeer General Practitioner"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 px-5 py-3.5 text-[15px]"><dt className="text-slate-500">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
                  ))}
                </dl>
              </div>
            )}
            {step === 6 && (
              <div className="py-4 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-brand-navy">
                  <CheckCircle2 className="h-10 w-10" />
                </motion.span>
                <h3 className="mt-5 text-2xl font-semibold">Booking confirmed (demo)</h3>
                <p className="mt-2 text-slate-600">Reference <span className="font-mono font-semibold">{ref}</span></p>
                <div className="mx-auto mt-5 inline-flex flex-wrap justify-center gap-4 rounded-2xl bg-brand-light px-6 py-4 text-sm">
                  <span className="flex items-center gap-2"><User className="h-4 w-4 text-brand-blue" />{details.name}</span>
                  <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-blue" />{date && fmt(date)}</span>
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-blue" />{time}</span>
                </div>
                <p className="mx-auto mt-5 max-w-md rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">This is a demonstration. No appointment has been made. Use the official patient portal above to book.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 md:px-8">
        {step > 0 && step < 6 ? <button onClick={() => go(-1)} className="btn-outline !py-2.5"><ArrowLeft className="h-4 w-4" />Back</button> : <span />}
        {step < 5 && <button disabled={!canNext} onClick={() => go(1)} className="btn-primary !py-2.5">{step === 0 ? "Start demo" : "Continue"}<ArrowRight className="h-4 w-4" /></button>}
        {step === 5 && <button onClick={() => go(1)} className="btn-green !py-2.5"><Check className="h-4 w-4" />Confirm (demo)</button>}
        {step === 6 && <button onClick={reset} className="btn-outline !py-2.5"><RotateCcw className="h-4 w-4" />Restart demo</button>}
      </div>
    </div>
  );
}
