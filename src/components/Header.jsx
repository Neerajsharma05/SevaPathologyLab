import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import Logo from "./Logo.jsx";
import { primaryPhone, whatsappLink } from "../data/business.js";

const links = [
  { href: "#home", label: "Home" },
  { href: "#who-we-serve", label: "Who We Serve" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
  { href: "#location", label: "Location" },
  { href: "#faq", label: "FAQs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  const handleNavClick = (e, href, isMobile = false) => {
    e.preventDefault();
    setActiveHref(href);

    const scrollToTarget = () => {
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = isMobile ? 76 : 88;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    };

    if (isMobile) {
      setOpen(false);
      // Wait for mobile drawer exit animation (250ms) to finish before scrolling
      setTimeout(scrollToTarget, 280);
    } else {
      scrollToTarget();
    }
  };

  // Smooth spring-driven reading progress bar along the top edge
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Accurate viewport-based scroll spy for every section
  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (isAtBottom) {
        for (let i = links.length - 1; i >= 0; i--) {
          if (document.querySelector(links[i].href)) {
            setActiveHref(links[i].href);
            return;
          }
        }
      }

      const triggerOffset = window.innerHeight * 0.35;
      let current = links[0].href;

      for (const link of links) {
        const section = document.querySelector(link.href);
        if (!section) continue;

        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = link.href;
        }
      }

      setActiveHref(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <>
      {/* Top-Edge Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-brand-800 via-brand-700 to-emerald-500"
      />

      {/* Detached Floating Capsule Header */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        <div
          className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border px-4 transition-all duration-300 sm:h-16 sm:px-6 ${
            scrolled
              ? "border-black/10 bg-white/85 shadow-[0_14px_40px_-10px_rgba(15,23,42,0.14)] backdrop-blur-2xl"
              : "border-black/10 bg-white/95 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)] backdrop-blur-xl"
          }`}
        >
          {/* LEFT: Logo + Subtle Live Status Dot */}
          <div className="flex items-center gap-3">
            <Logo />
            <span
              title="Lab Open for Inquiries"
              className="hidden items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-emerald-700 xl:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Open
            </span>
          </div>

          {/* CENTER: Minimalist Links with Animated Bottom Indicator */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const isActive = activeHref === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleNavClick(e, l.href, false)}
                  className={`relative px-3 py-2 text-xs font-bold tracking-tight transition-colors xl:text-sm ${
                    isActive
                      ? "text-brand-800"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-brand-800"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* RIGHT: Sleek Dark Call Pill + WhatsApp Quick Action + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Chat"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-surface text-emerald-700 transition-all hover:scale-105 hover:border-emerald-600/30 hover:bg-emerald-600 hover:text-white sm:inline-flex"
            >
              <MessageCircle size={16} aria-hidden="true" />
            </a>

            <a
              href={`tel:${primaryPhone.tel}`}
              className="group hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-brand-800 sm:inline-flex xl:text-sm"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-emerald-300 transition-transform group-hover:rotate-12">
                <Phone size={11} aria-hidden="true" />
              </span>
              <span>{primaryPhone.display}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-surface text-slate-900 transition-colors hover:bg-slate-950 hover:text-white lg:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Floating Dark-Glass Mobile Menu Card */}
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-slate-950/95 p-4 text-white shadow-2xl backdrop-blur-2xl lg:hidden"
            >
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {links.map((l) => {
                  const isActive = activeHref === l.href;
                  return (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={(e) => handleNavClick(e, l.href, true)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-white/15 text-emerald-300"
                            : "text-slate-200 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span>{l.label}</span>
                        <ArrowUpRight
                          size={15}
                          className={
                            isActive ? "text-emerald-300" : "text-slate-500"
                          }
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}