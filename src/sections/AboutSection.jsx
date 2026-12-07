import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  PhoneCall,
  ClipboardCheck,
  Microscope,
  Award,
  Sparkles,
} from "lucide-react";
import { business } from "../data/business.js";
// Option A: Import directly from your assets folder (recommended for Vite)
import proprietorImg from "../assets/images/auther.png";  

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AboutSection() {
  const a = business.address;
  // Uses business.proprietorImage if defined in data, otherwise falls back to /images/proprietor.jpg
  const authorPhoto = business?.autherImage || proprietorImg;

  return (
    <section
      id="about"
      className="relative scroll-mt-44 scroll-smooth overflow-hidden bg-surface py-16 sm:py-14"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-700/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-brand-800/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Top Main Grid: Proprietor Portrait Card (Left) + Lab Story & Feature Cards (Right) */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT COLUMN: Framed Proprietor / Author Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative offset frame behind photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-brand-800/20 via-brand-700/10 to-transparent opacity-80 transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Main Portrait Container */}
              <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-slate-100 shadow-2xl">
                <div className="aspect-[4/4.5] w-full overflow-hidden">
                  <img
                    src={authorPhoto}
                    alt={
                      business.proprietor
                        ? `${business.proprietor} — Proprietor, ${business.name}`
                        : `Proprietor of ${business.name}`
                    }
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Bottom Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent"
                />

                {/* Floating Proprietor Nameplate inside bottom of portrait */}
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-white/15 p-4 text-white backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-emerald-300">
                        <Award size={13} aria-hidden="true" />
                        Proprietor &amp; Lab Head
                      </span>
                      <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                        {business.proprietor || "Lab Proprietor"}
                      </h3>
                      <p className="text-xs text-white/80">{business.name}</p>
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Microscope size={20} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: About Details, Highlights & Proprietor Info */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <motion.div
              custom={0.05}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-brand-800/5 px-3.5 py-1.5"
            >
              <Sparkles size={14} className="text-brand-700" aria-hidden="true" />
              <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                About the lab
              </p>
            </motion.div>

            {/* Section Title */}
            <motion.h2
              custom={0.12}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="section-title mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              About{" "}
              <span className="text-brand-800">{business.name}</span>
            </motion.h2>

            {/* Main Description */}
            <motion.p
              custom={0.18}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mt-5 text-base leading-relaxed text-muted sm:text-lg"
            >
              {business.name} is a pathology laboratory located at {a.line1},{" "}
              {a.landmark.toLowerCase()}, in {a.locality}, {a.district}. You can
              call or message the lab to ask whether a test is available, what
              to do before a test, or how to reach us.
            </motion.p>

            {/* 3 Modern Feature Icon Cards */}
            <motion.div
              custom={0.25}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mt-7 grid gap-4 sm:grid-cols-3"
            >
              <div className="rounded-2xl border border-black/10 bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
                  <ClipboardCheck size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Test Availability
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Quickly confirm any pathology test before visiting.
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700">
                  <PhoneCall size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Pre-Test Guidance
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Ask about fasting or preparation instructions via call.
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-700">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Easy Landmark
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Conveniently situated {a.landmark.toLowerCase()}, {a.locality}.
                </p>
              </div>
            </motion.div>

            {/* Proprietor Info Banner */}
            {business.showProprietor && (
              <motion.div
                custom={0.32}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-800/15 bg-brand-800/5 px-5 py-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-white">
                    <Building2 size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted">
                      Managed &amp; Operated By
                    </p>
                    <p className="text-sm font-bold text-ink sm:text-base">
                      Proprietor: {business.proprietor}
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="rounded-xl bg-brand-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  Contact Lab
                </a>
              </motion.div>
            )}
          </div>
        </div>

        {/* Optional Lab Photo Gallery (Renders only when business.photos has items) */}
        {business.photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mt-16 border-t border-black/10 pt-12"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-brand-700">
                  Inside the Facility
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Lab Gallery
                </h3>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {business.photos.map((p, idx) => (
                <motion.div
                  key={p.src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-slate-100 shadow-sm"
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                    className="h-60 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}