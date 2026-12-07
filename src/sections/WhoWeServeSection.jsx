import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  HeartHandshake,
  ShieldCheck,
  Microscope,
  Users,
  Stethoscope,
  Home,
  Baby,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  FileCheck2,
} from "lucide-react";
import { WhatsAppButton } from "../components/ContactActions.jsx";
import { business } from "../data/business.js";

const TABS = [
  {
    id: "who-we-are",
    label: "Who We Are",
    icon: Building2,
    badge: "Our Identity & Standards",
    title: "Dedicated to Accurate & Accessible Pathology",
    subtitle:
      "Combining modern diagnostic equipment with transparent, patient-first care right in your neighborhood.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Strict quality control & calibrated analyzers",
      "Transparent guidance before and after every test",
    ],
    cards: [
      {
        title: "Modern Diagnostic Infrastructure",
        description:
          "Equipped with reliable automated biochemistry and hematology analyzers to deliver consistent, reproducible lab results.",
        tag: "Precision Lab",
        icon: Microscope,
      },
      {
        title: "Strict Hygiene & Sterile Safety",
        description:
          "100% single-use sterile needles, sealed vacutainers, and sanitized collection rooms for complete patient safety.",
        tag: "Zero-Contamination",
        icon: ShieldCheck,
      },
      {
        title: "Fast Turnaround & Clear Reports",
        description:
          "Most routine blood and urine reports are delivered the same day, with easy-to-read formatting for your consulting doctor.",
        tag: "Same-Day Reports",
        icon: FileCheck2,
      },
      {
        title: "Local Trust & Personal Support",
        description:
          "Directly accessible by phone or WhatsApp so you never have to guess about fasting rules, test availability, or lab timings.",
        tag: "Patient-First",
        icon: Clock,
      },
    ],
  },
  {
    id: "what-we-serve",
    label: "What We Serve",
    icon: HeartHandshake,
    badge: "Care For Every Need",
    title: "Tailored Diagnostics for Patients & Families",
    subtitle:
      "Whether it is a routine doctor-prescribed test, seasonal fever check, or preventive wellness screening, we serve every stage of care.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Walk-in testing with minimal waiting time",
      "Support for all age groups from children to seniors",
    ],
    cards: [
      {
        title: "Walk-In Patients & Doctor Referrals",
        description:
          "Quick sample collection for prescription blood, urine, thyroid, and infection tests recommended by local physicians and clinics.",
        tag: "Daily OPD Care",
        icon: Stethoscope,
      },
      {
        title: "Families & Preventive Checkups",
        description:
          "Routine sugar, lipid, liver, kidney, and vitamin screenings to help individuals and families monitor long-term health.",
        tag: "Preventive Health",
        icon: Users,
      },
      {
        title: "Senior Citizens & Chronic Care",
        description:
          "Gentle, attentive sample collection and regular monitoring panels for diabetes, hypertension, and thyroid management.",
        tag: "Senior Friendly",
        icon: Home,
      },
      {
        title: "Maternal & Pediatric Diagnostics",
        description:
          "Careful, hygienic testing for antenatal pregnancy profiles, anemia checks, and routine pediatric fever panels.",
        tag: "Gentle Care",
        icon: Baby,
      },
    ],
  },
];

export default function WhoWeServeSection() {
  const [activeTabId, setActiveTabId] = useState("who-we-are");
  const a = business.address;

  const currentTab =
    TABS.find((tab) => tab.id === activeTabId) || TABS[0];
  const BadgeIcon = currentTab.icon;

  return (
    <section
      id="who-we-serve"
      className="relative overflow-hidden bg-surface py-16 sm:py-14"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute  top-16 left-0 h-96 w-96 rounded-full bg-brand-700/5 blur-3xl"
      />

      <div className="container-page relative  z-10">
        {/* Header Row + Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-brand-800/5 px-3.5 py-1.5">
              <Building2 size={14} className="text-brand-700" aria-hidden="true" />
              <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                Who We Are &amp; What We Serve
              </p>
            </div>

            <h2 className="section-title mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Reliable Diagnostics for{" "}
              <span className="text-brand-800">{a.locality}</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Learn about our laboratory standards and the patients, families,
              and healthcare needs we serve every day.
            </p>
          </motion.div>

          {/* Segmented Pill Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            role="tablist"
            aria-label="Who we are and what we serve"
            className="inline-flex w-full rounded-2xl border border-black/10 bg-surface p-1.5 sm:w-auto"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTabId;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all sm:flex-initial sm:text-sm ${
                    isActive
                      ? "bg-brand-800 text-white shadow-md shadow-brand-800/20"
                      : "text-slate-700 hover:text-brand-800"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Split-Panel Directory Body */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT PANEL: Sticky High-Quality Visual Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-black/10 bg-surface shadow-lg">
                {/* High-Resolution Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={currentTab.image}
                    alt={currentTab.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <BadgeIcon size={14} className="text-emerald-300" />
                    <span>{currentTab.badge}</span>
                  </div>
                </div>

                {/* Narrative Summary & Quick Action */}
                <div className="p-6">
                  <h3 className="text-xl font-extrabold leading-snug text-slate-900">
                    {currentTab.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {currentTab.subtitle}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-black/10 pt-4 text-xs text-slate-700">
                    {currentTab.highlights.map((point) => (
                      <div key={point} className="flex items-center gap-2">
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-emerald-600"
                        />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <WhatsAppButton
                      label="Message Our Lab"
                      className="w-full justify-center"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT PANEL: 4 Structured Pillar Cards */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.ul
                key={currentTab.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {currentTab.cards.map((card, idx) => {
                  const CardIcon = card.icon;
                  return (
                    <motion.li
                      key={card.title}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-700/30 hover:bg-white hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-800/10 text-brand-800 transition-colors group-hover:bg-brand-800 group-hover:text-white">
                            <CardIcon size={20} aria-hidden="true" />
                          </div>
                          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-800 shadow-2xs">
                            {card.tag}
                          </span>
                        </div>

                        <h4 className="mt-4 text-base font-bold text-slate-900 transition-colors group-hover:text-brand-800">
                          {card.title}
                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-black/5 pt-3">
                        <a
                          href="#services"
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-800 transition-colors hover:text-brand-700"
                        >
                          <span>Explore tests</span>
                          <ArrowUpRight
                            size={14}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}