import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Navigation,
  Copy,
  Check,
  Building2,
} from "lucide-react";
import MapSection from "../components/MapSection.jsx";
import { DirectionsButton } from "../components/ContactActions.jsx";
import { business, fullAddress } from "../data/business.js";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function LocationSection() {
  const [copied, setCopied] = useState(false);
  const a = business.address;

  const handleCopyAddress = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-surface py-16 sm:py-14"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 h-80 w-80 rounded-full bg-brand-700/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            custom={0.05}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-brand-800/5 px-3.5 py-1.5">
              <Navigation size={14} className="text-brand-700" aria-hidden="true" />
              <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                Lab Location
              </p>
            </div>

            <h2 className="section-title mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Visit <span className="text-brand-800">{business.name}</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Conveniently located at {a.line1}, {a.landmark.toLowerCase()} in{" "}
              {a.locality} for quick walk-in sample collection.
            </p>
          </motion.div>

          <motion.div
            custom={0.12}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <DirectionsButton />
          </motion.div>
        </div>

        {/* Split Layout: Address & Hours Cards (Left 5 Cols) + Interactive Map (Right 7 Cols) */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT PANEL: Address, Landmark & Timings */}
          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between gap-5 lg:col-span-5"
          >
            {/* Address Card */}
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-800/10 text-brand-800">
                  <MapPin size={21} aria-hidden="true" />
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-surface px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-800/30 hover:text-brand-800"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span className="text-emerald-700">Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900">
                Complete Address
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {fullAddress}
              </p>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs font-medium text-slate-700">
                <Building2 size={15} className="shrink-0 text-brand-700" />
                <span>Landmark: {a.landmark}</span>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-700">
                  <Clock size={21} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Opening Hours
                  </h3>
                  <p className="text-xs text-muted">Walk-in sample collection</p>
                </div>
              </div>

              <div className="mt-4 border-t border-black/5 pt-4">
                {business.hours ? (
                  <ul className="space-y-2 text-sm">
                    {business.hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex items-center justify-between text-ink"
                      >
                        <span className="font-medium text-muted">{h.days}</span>
                        <span className="font-bold text-slate-900">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">
                    Please call the lab to confirm daily sample collection
                    timings.
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* RIGHT PANEL: Framed Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/10 bg-white p-2.5 shadow-lg sm:p-3">
              {/* Top Map Status Bar */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {business.name} • {a.locality}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-muted">
                  {a.district}, {a.state} – {a.pin}
                </span>
              </div>

              <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-black/5 sm:min-h-[380px]">
                <MapSection />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}