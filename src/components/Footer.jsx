import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUp,
  ShieldAlert,
  Lock,
} from "lucide-react";
import Logo from "./Logo.jsx";
import { business, fullAddress, whatsappLink } from "../data/business.js";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Lab", href: "#about" },
  { label: "Tests & Services", href: "#services" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Location & Map", href: "#location" },
  { label: "Contact Us", href: "#contact" },
  { label: "FAQs", href: "#faq" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-slate-950 pb-24 text-sm text-slate-300 sm:pb-0">
      {/* Subtle geometric background grid matching dark sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]"
      />

      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl"
      />

      <div className="container-page relative z-10 py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* COLUMN 1: Brand Identity, Address & Direct Contact (5 Cols) */}
          <div className="lg:col-span-5">
            <Logo light />

            <div className="mt-5 flex items-start gap-2.5 text-slate-300">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <p className="max-w-md leading-relaxed">{fullAddress}.</p>
            </div>

            {/* Direct Contact Pills */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {business.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-emerald-400/40 hover:bg-white/10"
                >
                  <Phone size={13} className="text-emerald-400" />
                  <span>{p.display}</span>
                </a>
              ))}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle size={13} />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${business.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Mail size={13} className="text-sky-400" />
                <span className="break-all">{business.email}</span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Quick Section Navigation (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-slate-300 transition-colors hover:text-emerald-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Medical & Privacy Disclaimers (4 Cols) */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-amber-300">
                <ShieldAlert size={14} aria-hidden="true" />
                <span>Medical Note</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Information on this website is general and is not medical advice
                or a diagnosis. Please follow the instructions of your doctor
                and the lab.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-sky-300">
                <Lock size={14} aria-hidden="true" />
                <span>Privacy Notice</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                This website does not collect your personal or medical details.
                The map is provided by Google Maps; WhatsApp and phone links
                open those apps and are subject to their own policies.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-semibold text-slate-200 transition-all hover:border-emerald-400/40 hover:bg-white/10 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}