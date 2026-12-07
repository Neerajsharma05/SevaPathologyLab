import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { primaryPhone, whatsappLink } from "../data/business.js";

/** Mobile-only asymmetric Call & WhatsApp dock. Appears only after user scrolls down. */
export default function StickyActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Hero section se neeche scroll karne par (250px ke baad) hi show kare
      setVisible(window.scrollY > 250);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:hidden"
        >
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            {/* LEFT: Frosted Light Capsule with Live Status + Call CTA */}
            <div className="pointer-events-auto flex flex-1 items-center justify-between gap-2 rounded-full border border-black/10 bg-white/95 py-1.5 pr-1.5 pl-4 shadow-[0_10px_30px_rgba(15,23,42,0.14)] backdrop-blur-xl">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span className="truncate text-[11px] font-bold tracking-wide uppercase text-slate-500">
                    Lab Desk
                  </span>
                </div>
                <p className="truncate text-xs font-extrabold text-slate-900">
                  {primaryPhone.display}
                </p>
              </div>

              <motion.a
                whileTap={{ scale: 0.95 }}
                href={`tel:${primaryPhone.tel}`}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand-800 px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call</span>
              </motion.a>
            </div>

            {/* RIGHT: Standalone Emerald WhatsApp Orb */}
            <motion.a
              whileTap={{ scale: 0.92 }}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[0_10px_25px_rgba(5,150,105,0.38)] ring-2 ring-white transition-colors hover:bg-emerald-500"
            >
              <MessageCircle size={24} aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}