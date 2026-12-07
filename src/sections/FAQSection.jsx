import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Plus,
  Minus,
  MessageCircle,
  Phone,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { faqs } from "../data/faqs.js";
import { business, whatsappLink } from "../data/business.js";

const revealUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function FAQSection() {
  // First FAQ open by default for immediate readability; click any item to toggle
  const [openIndex, setOpenIndex] = useState(0);
  const primaryPhone = business.phones?.[0];

  const toggleFAQ = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-0 h-96 w-96 rounded-full bg-brand-700/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT PANEL: Sticky Header & Quick Support Concierge Card (5 Cols) */}
          <motion.div
            custom={0.05}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-surface px-3.5 py-1.5">
              <HelpCircle size={14} className="text-brand-700" aria-hidden="true" />
              <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                FAQs
              </p>
            </div>

            <h2 className="section-title mt-3.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]">
              Frequently Asked{" "}
              <span className="text-brand-800">Questions</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Quick answers about fasting requirements, sample collection,
              report delivery, and visiting {business.name}.
            </p>

            {/* Dark Concierge Help Card matching Location & Contact Sections */}
            <div className="relative mt-8 overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:2.5rem_2.5rem]"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-emerald-300">
                  <Sparkles size={12} />
                  Need Personal Guidance?
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-white">
                  Still have a question before your test?
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Message or call our pathology desk directly to confirm test
                  preparation or lab timings.
                </p>

                <div className="mt-5 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                    <span>Instant reply on WhatsApp</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                    <span>Clear fasting &amp; sample prep instructions</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 sm:text-sm"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>

                  {primaryPhone && (
                    <a
                      href={`tel:${primaryPhone.tel}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-white/20 sm:text-sm"
                    >
                      <Phone size={15} aria-hidden="true" />
                      <span>Call Lab</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT PANEL: Numbered Interactive Accordion Stack (7 Cols) */}
          <div className="space-y-3.5 lg:col-span-7">
            {faqs.map((f, idx) => {
              const isOpen = openIndex === idx;
              const numberLabel = String(idx + 1).padStart(2, "0");

              return (
                <motion.div
                  key={f.q}
                  custom={Math.min(idx * 0.05, 0.3)}
                  variants={revealUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-brand-800/30 bg-white shadow-md"
                      : "border-black/10 bg-surface/60 hover:border-brand-800/20 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                          isOpen
                            ? "bg-brand-800 text-white"
                            : "bg-white text-brand-800 shadow-2xs"
                        }`}
                      >
                        {numberLabel}
                      </span>

                      <span
                        className={`text-sm font-bold transition-colors sm:text-base ${
                          isOpen ? "text-brand-800" : "text-slate-900"
                        }`}
                      >
                        {f.q}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-brand-800 bg-brand-800 text-white"
                          : "border-black/10 bg-white text-slate-700"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={16} aria-hidden="true" />
                      ) : (
                        <Plus size={16} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-black/5 px-5 pt-3.5 pb-6 pl-16 text-sm leading-relaxed text-muted sm:px-6 sm:pl-[4.5rem] sm:text-base">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}