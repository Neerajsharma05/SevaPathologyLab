import { motion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  Phone,
  Microscope,
  TestTube2,
  FileCheck2,
  Clock,
  ShieldCheck,
} from "lucide-react";
import ContactActions from "./ContactActions.jsx";
import { business } from "../data/business.js";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const a = business.address;
  const second = business.phones[1];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-surface py-6 sm:py-10 lg:py-8"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-700/5 blur-3xl"
      />

      <div className="container-page w-full">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE: Full-Height Single-Screen Hero Image + Floating Icon Badges */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Main Image Frame sized to fit inside one viewport */}
              <div className="group relative overflow-hidden rounded-3xl border border-black/10 bg-slate-100 shadow-2xl">
                <div className="aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-[74vh] lg:max-h-[640px] lg:min-h-[480px]">
                  <img
                    src={
                      business.heroImage ||
                      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1400&q=85"
                    }
                    alt={`${business.name} diagnostic laboratory`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Top gradient for floating pills */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent"
                />
                {/* Bottom gradient for icon bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
                />

                {/* Top Floating Pill with Icon */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-lg backdrop-blur-md">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-700 text-white">
                    <Microscope size={12} />
                  </span>
                  <span>Trusted Pathology Lab</span>
                </div>

                {/* Bottom Integrated Diagnostic Icon Strip (No overlap outside image) */}
                <div className="absolute right-4 bottom-4 left-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/20 bg-white/15 p-2.5 text-white backdrop-blur-xl sm:gap-3 sm:p-3">
                  <div className="flex items-center gap-2.5 rounded-xl bg-black/25 px-2.5 py-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-emerald-300">
                      <TestTube2 size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">Blood &amp; Urine</p>
                      <p className="truncate text-[11px] text-white/75">All Lab Tests</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-black/25 px-2.5 py-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-sky-300">
                      <FileCheck2 size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">Fast Reports</p>
                      <p className="truncate text-[11px] text-white/75">Accurate Results</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-black/25 px-2.5 py-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-amber-300">
                      <ShieldCheck size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">Safe &amp; Hygienic</p>
                      <p className="truncate text-[11px] text-white/75">Sterile Care</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Clean Side-by-Side Typography, Icons & Location Card */}
          <div className="lg:col-span-6">
            <div className="max-w-xl">
              {/* Eyebrow Badge with Icon */}
              <motion.div
                custom={0.05}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-brand-800/5 px-3.5 py-1.5"
              >
                <Microscope size={15} className="text-brand-700" aria-hidden="true" />
                <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                  {business.name}
                </p>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                custom={0.12}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                Pathology lab in{" "}
                <span className="text-brand-800">
                  {a.locality}, {a.district}
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                custom={0.2}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-4 text-base leading-relaxed text-muted sm:text-lg"
              >
                {business.name} is a pathology laboratory at Medico Market, in
                front of the CHC in {a.locality}. Call or message us to ask
                about a test, timings or directions.
              </motion.p>

              {/* Primary Contact CTA Buttons */}
              <motion.div
                custom={0.28}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-6"
              >
                <ContactActions />
              </motion.div>

              {/* Secondary Number + Quick Timing Pill */}
              <motion.div
                custom={0.34}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
              >
                {second && (
                  <div className="inline-flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-700/10 text-brand-700">
                      <Phone size={14} aria-hidden="true" />
                    </span>
                    <span>Other number:</span>
                    <a
                      className="font-semibold text-brand-800 underline decoration-brand-800/40 underline-offset-4 transition-colors hover:text-brand-700"
                      href={`tel:${second.tel}`}
                    >
                      {second.display}
                    </a>
                  </div>
                )}

                <div className="inline-flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700">
                    <Clock size={14} aria-hidden="true" />
                  </span>
                  <span className="font-medium text-slate-700">Walk-ins Welcome</span>
                </div>
              </motion.div>

              {/* Clean Compact Address Box on Right Side */}
              <motion.div
                custom={0.4}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-6 rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
                      <MapPin size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                        Visit the lab
                      </h2>
                      <address className="mt-1 not-italic text-xs leading-relaxed text-muted sm:text-sm">
                        {a.line1}, {a.landmark}, {a.locality}, {a.district},{" "}
                        {a.state} – {a.pin}
                      </address>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-brand-800/20 bg-brand-800/5 px-3 py-2 text-xs font-semibold text-brand-800 transition-all hover:bg-brand-800 hover:text-white"
                  >
                    <span>Map</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}