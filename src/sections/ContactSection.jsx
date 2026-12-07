import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  User,
  FlaskConical,
  ArrowUpRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { business, whatsappLink } from "../data/business.js";

const QUICK_TESTS = [
  "CBC / Blood Test",
  "Thyroid (T3, T4, TSH)",
  "Blood Sugar / HbA1c",
  "Urine Routine",
  "Fever Panel",
];

const revealUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    testName: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const primaryPhone = business.phones?.[0]?.tel || "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuickTest = (test) => {
    setFormData((prev) => ({
      ...prev,
      testName: prev.testName === test ? "" : test,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanPhone = primaryPhone.replace(/[^0-9]/g, "");
    const lines = [
      `Hello ${business.name}, I have a test inquiry:`,
      `• Name: ${formData.name}`,
      `• Phone: ${formData.phone}`,
      formData.testName ? `• Test / Service: ${formData.testName}` : null,
      formData.message ? `• Message: ${formData.message}` : null,
    ].filter(Boolean);

    const encodedText = encodeURIComponent(lines.join("\n"));

    if (cleanPhone) {
      window.open(
        `https://wa.me/${cleanPhone}?text=${encodedText}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-surface py-16 sm:py-14"
    >
      {/* Ambient top accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-brand-700/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            custom={0.05}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-white px-4 py-1.5 shadow-2xs"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
              Contact Us
            </p>
          </motion.div>

          <motion.h2
            custom={0.12}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-title mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Ask About a Test or{" "}
            <span className="text-brand-800">Book a Visit</span>
          </motion.h2>

          <motion.p
            custom={0.18}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-3 text-sm leading-relaxed text-muted sm:text-base"
          >
            Choose a test below or send a message—our pathology desk will reply
            promptly with charges, fasting rules, and timings.
          </motion.p>
        </div>

        {/* Unified Architectural Split Container */}
        <motion.div
          custom={0.22}
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-12 grid max-w-6xl overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl lg:grid-cols-12"
        >
          {/* LEFT PANEL: Dark High-Contrast Concierge Panel (5 Cols) */}
          <div className="relative flex flex-col justify-between bg-slate-950 p-7 text-white sm:p-10 lg:col-span-5">
            {/* Subtle geometric grid overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:3rem_3rem]"
            />

            <div className="relative z-10">
              <span className="inline-block rounded-lg bg-white/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-emerald-300">
                Direct Desk
              </span>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                Get in touch with {business.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Prefer calling or sending a prescription photo directly? Use any
                channel below.
              </p>

              {/* Direct Contact Rows */}
              <div className="mt-8 space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                      Call Direct
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      {business.phones.map((p) => (
                        <a
                          key={p.tel}
                          href={`tel:${p.tel}`}
                          className="inline-flex items-center gap-1 text-base font-bold text-white transition-colors hover:text-emerald-300"
                        >
                          <span>{p.display}</span>
                          <ArrowUpRight size={14} className="opacity-75" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <MessageCircle size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                      WhatsApp Chat
                    </p>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-base font-bold text-emerald-300 transition-colors hover:text-emerald-200"
                    >
                      <span>{business.whatsapp.display}</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <p className="text-xs text-slate-400">
                      Share prescription photo for quick quote
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${business.email}`}
                      className="mt-1 inline-block break-all text-sm font-semibold text-slate-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Trust Strip inside Dark Panel */}
            <div className="relative z-10 mt-10 space-y-2.5 border-t border-white/10 pt-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Clock size={15} className="shrink-0 text-emerald-400" />
                <span>Fast response during lab working hours</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="shrink-0 text-emerald-400" />
                <span>Clear guidance on fasting &amp; sample prep</span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Crisp White Inquiry Form (7 Cols) */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between bg-white p-7 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Send a Quick Inquiry
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Tap a common test below or type your question—submitting opens
                  a pre-filled WhatsApp message.
                </p>
              </div>

              {/* Quick-Select Test Pills */}
              <div className="mb-6">
                <span className="mb-2 block text-[11px] font-bold tracking-wider uppercase text-muted">
                  Popular Tests (Tap to select)
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TESTS.map((test) => {
                    const isSelected = formData.testName === test;
                    return (
                      <button
                        key={test}
                        type="button"
                        onClick={() => handleQuickTest(test)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-brand-800 text-white shadow-sm"
                            : "border border-black/10 bg-surface text-slate-700 hover:border-brand-800/30 hover:text-brand-800"
                        }`}
                      >
                        {test}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold tracking-wide uppercase text-slate-700"
                  >
                    Your Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
                    />
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="h-12 w-full rounded-xl border border-black/10 bg-surface/60 pr-4 pl-10 text-sm text-slate-900 outline-none transition-all placeholder:text-muted/70 focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-bold tracking-wide uppercase text-slate-700"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
                    />
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98765 43210"
                      className="h-12 w-full rounded-xl border border-black/10 bg-surface/60 pr-4 pl-10 text-sm text-slate-900 outline-none transition-all placeholder:text-muted/70 focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10"
                    />
                  </div>
                </div>

                {/* Test / Service Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-test"
                    className="mb-1.5 block text-xs font-bold tracking-wide uppercase text-slate-700"
                  >
                    Test or Service Name (Optional)
                  </label>
                  <div className="relative">
                    <FlaskConical
                      size={16}
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
                    />
                    <input
                      id="contact-test"
                      name="testName"
                      type="text"
                      value={formData.testName}
                      onChange={handleChange}
                      placeholder="Or type any specific test name..."
                      className="h-12 w-full rounded-xl border border-black/10 bg-surface/60 pr-4 pl-10 text-sm text-slate-900 outline-none transition-all placeholder:text-muted/70 focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold tracking-wide uppercase text-slate-700"
                  >
                    Message or Question <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ask about test charges, fasting instructions, or morning timings..."
                    className="w-full rounded-xl border border-black/10 bg-surface/60 p-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-muted/70 focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10"
                  />
                </div>
              </div>
            </div>

            {/* Submit Footer */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-black/5 pt-6 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-brand-800/20 transition-all hover:bg-brand-700 hover:shadow-lg sm:w-auto"
              >
                <Send
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Send Inquiry on WhatsApp</span>
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 sm:text-sm"
                >
                  <CheckCircle2 size={17} />
                  <span>Inquiry ready! Check WhatsApp.</span>
                </motion.div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}