import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  FlaskConical,
  Droplets,
  Activity,
  Sparkles,
  ShieldAlert,
  Clock,
  TestTube2,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Info,
  CheckCircle2,
} from "lucide-react";
import { CallButton, WhatsAppButton } from "../components/ContactActions.jsx";
import { serviceCategories } from "../data/services.js";
import { business } from "../data/business.js";

const CATEGORY_META = {
  "Blood & Hematology Tests": {
    icon: Droplets,
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
  },
  "Urine & Clinical Pathology": {
    icon: FlaskConical,
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
  },
  "Diabetes & Biochemistry": {
    icon: Activity,
    image:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80",
  },
  "Thyroid, Hormones & Vitamins": {
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
  },
  "Fever, Serology & Infectious Panels": {
    icon: ShieldAlert,
    image:
      "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80",
  },
};

const DEFAULT_BANNER =
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80";

const INITIAL_VISIBLE_COUNT = 4;

export default function ServicesSection() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState(
    serviceCategories[0]?.name || "Blood & Hematology Tests"
  );
  const [showAll, setShowAll] = useState(false);

  const hasList = serviceCategories.some((c) => c.items.length > 0);
  const primaryPhone = business.phones?.[0]?.tel || "";
  const isSearching = query.trim().length > 0;

  // When searching, search across ALL categories; otherwise show active tab's category
  const displayedData = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (q) {
      const matches = [];
      serviceCategories.forEach((cat) => {
        cat.items.forEach((item) => {
          if (
            item.name.toLowerCase().includes(q) ||
            (item.description || "").toLowerCase().includes(q) ||
            (item.sample || "").toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q)
          ) {
            matches.push({ ...item, categoryName: cat.name });
          }
        });
      });
      return {
        mode: "search",
        category: null,
        items: matches,
      };
    }

    const currentCat =
      serviceCategories.find((c) => c.name === activeTab) ||
      serviceCategories[0];

    return {
      mode: "tab",
      category: currentCat,
      items: currentCat ? currentCat.items : [],
    };
  }, [query, activeTab]);

  const visibleItems = showAll
    ? displayedData.items
    : displayedData.items.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMoreItems = displayedData.items.length > INITIAL_VISIBLE_COUNT;
  const remainingCount = displayedData.items.length - INITIAL_VISIBLE_COUNT;

  const handleTabChange = (catName) => {
    setActiveTab(catName);
    setShowAll(false); // Reset collapsed state when switching tabs
  };

  const buildWhatsAppLink = (testName) => {
    const cleanPhone = primaryPhone.replace(/[^0-9]/g, "");
    const message = encodeURIComponent(
      `Hello ${business.name}, I would like to ask about the "${testName}" test (availability, price, and timings).`
    );
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${message}`
      : "#contact";
  };

  const activeMeta = displayedData.category
    ? CATEGORY_META[displayedData.category.name] || {}
    : {};
  const ActiveIcon = activeMeta.icon || FlaskConical;
  const activeImage =
    displayedData.category?.image || activeMeta.image || DEFAULT_BANNER;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-surface py-16 sm:py-14"
    >
      <div className="container-page relative z-10">
        {/* Top Header + Instant Search Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-800/15 bg-brand-800/5 px-3.5 py-1.5">
              <TestTube2 size={14} className="text-brand-700" aria-hidden="true" />
              <p className="eyebrow !m-0 text-xs font-bold tracking-wider uppercase text-brand-800">
                Tests &amp; services
              </p>
            </div>

            <h2 className="section-title mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Diagnostic <span className="text-brand-800">Tests &amp; Panels</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Select a category below or search by test name to check sample
              requirements and timings.
            </p>
          </motion.div>

          {/* Search Box */}
          {hasList && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="w-full lg:max-w-sm"
            >
              <label htmlFor="test-search" className="sr-only">
                Search tests
              </label>
              <div className="relative">
                <Search
                  size={18}
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="test-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowAll(false);
                  }}
                  placeholder="Search CBC, Urine, Thyroid, Sugar..."
                  className="h-12 w-full rounded-2xl border border-black/10 bg-white pr-10 pl-11 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-muted/80 focus:border-brand-700 focus:ring-4 focus:ring-brand-700/10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-muted hover:bg-surface hover:text-slate-900"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {!hasList ? (
          <div className="card mt-8 max-w-3xl rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <p className="text-muted">
              The lab&apos;s confirmed list of tests will be published here
              soon. Until then, please call or WhatsApp us to ask whether a
              particular test is available.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <CallButton />
              <WhatsAppButton label="Ask on WhatsApp" />
            </div>
          </div>
        ) : (
          <>
            {/* Horizontal Category Tabs (Hidden while actively typing a search query) */}
            {!isSearching && (
              <div
                className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-black/10 pb-4 no-scrollbar"
                role="tablist"
                aria-label="Diagnostic test categories"
              >
                {serviceCategories.map((cat) => {
                  const Icon = CATEGORY_META[cat.name]?.icon || FlaskConical;
                  const isActive = activeTab === cat.name;

                  return (
                    <button
                      key={cat.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabChange(cat.name)}
                      className={`inline-flex shrink-0 items-center  gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                        isActive
                          ? "bg-brand-800 text-white shadow-md shadow-brand-800/20"
                          : "border border-black/10 bg-white text-slate-700 hover:border-brand-800/30 hover:text-brand-800"
                      }`}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{cat.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-surface text-muted"
                        }`}
                      >
                        {cat.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Content Area: Compact Split View (Zero Excessive Scrolling) */}
            <div className="mt-8" aria-live="polite">
              {displayedData.items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-black/10 bg-white p-8 text-center shadow-sm"
                >
                  <p className="text-base font-bold text-slate-900">
                    No matching test found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                    We perform many specialized tests beyond this list. Call or
                    WhatsApp us directly to confirm availability.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <CallButton />
                    <WhatsAppButton label="Ask on WhatsApp" />
                  </div>
                </motion.div>
              ) : (
                <div
                  className={`grid items-start gap-8 ${
                    displayedData.mode === "tab"
                      ? "lg:grid-cols-12"
                      : "grid-cols-1"
                  }`}
                >
                  {/* LEFT PANEL: Sticky Category Visual Card (Shown in Tab Mode) */}
                  {displayedData.mode === "tab" && displayedData.category && (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={displayedData.category.name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:sticky lg:top-24 lg:col-span-5"
                      >
                        <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg">
                          {/* Category Image */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                            <img
                              src={activeImage}
                              alt={displayedData.category.name}
                              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                            />
                            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                              <ActiveIcon size={14} className="text-emerald-300" />
                              <span>
                                {displayedData.category.items.length} Tests
                                Available
                              </span>
                            </div>
                          </div>

                          {/* Category Summary & Quick CTA */}
                          <div className="p-6">
                            <h3 className="text-xl font-extrabold text-slate-900">
                              {displayedData.category.name}
                            </h3>
                            {displayedData.category.tagline && (
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {displayedData.category.tagline}
                              </p>
                            )}

                            <div className="mt-5 space-y-2 border-t border-black/10 pt-4 text-xs text-slate-700">
                              <div className="flex items-center gap-2">
                                <CheckCircle2
                                  size={15}
                                  className="text-emerald-600"
                                />
                                <span>Sterile single-use sample collection</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2
                                  size={15}
                                  className="text-emerald-600"
                                />
                                <span>Same-day reporting for routine tests</span>
                              </div>
                            </div>

                            <div className="mt-6">
                              <WhatsAppButton
                                label={`Ask about ${displayedData.category.name}`}
                                className="w-full justify-center"
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  )}

                  {/* RIGHT PANEL: Compact Test List + View More Button */}
                  <div
                    className={
                      displayedData.mode === "tab"
                        ? "lg:col-span-7"
                        : "w-full"
                    }
                  >
                    {displayedData.mode === "search" && (
                      <p className="mb-4 text-xs font-semibold tracking-wider uppercase text-muted">
                        Found {displayedData.items.length} matching{" "}
                        {displayedData.items.length === 1 ? "test" : "tests"}
                      </p>
                    )}

                    <motion.ul
                      layout
                      className={`grid gap-3.5 ${
                        displayedData.mode === "search"
                          ? "sm:grid-cols-2 lg:grid-cols-3"
                          : "grid-cols-1"
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        {visibleItems.map((item, idx) => (
                          <motion.li
                            key={item.name}
                            layout
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.35,
                              delay: Math.min(idx * 0.04, 0.2),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="group flex flex-col justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition-all duration-200 hover:border-brand-700/30 hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                          >
                            <div className="min-w-0 flex-1">
                              {item.categoryName && (
                                <span className="mb-1 inline-block text-[11px] font-bold tracking-wider uppercase text-brand-700">
                                  {item.categoryName}
                                </span>
                              )}

                              <h4 className="text-base font-bold text-slate-900 transition-colors group-hover:text-brand-800">
                                {item.name}
                              </h4>

                              {item.description && (
                                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                                  {item.description}
                                </p>
                              )}

                              {/* Compact Sample & Fasting Badges */}
                              {(item.sample || item.fasting) && (
                                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium">
                                  {item.sample && (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2.5 py-1 text-slate-700">
                                      <Droplets
                                        size={12}
                                        className="text-brand-700"
                                      />
                                      {item.sample}
                                    </span>
                                  )}
                                  {item.fasting && (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2.5 py-1 text-slate-700">
                                      <Clock
                                        size={12}
                                        className="text-emerald-700"
                                      />
                                      {item.fasting}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Right Action Pill */}
                            <a
                              href={buildWhatsAppLink(item.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-800/15 bg-brand-800/5 px-3.5 py-2.5 text-xs font-bold text-brand-800 transition-all hover:bg-brand-800 hover:text-white"
                            >
                              <span>Ask Timing</span>
                              <ArrowUpRight size={14} />
                            </a>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </motion.ul>

                    {/* VIEW MORE / SHOW LESS BUTTON */}
                    {hasMoreItems && (
                      <div className="mt-6 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setShowAll((prev) => !prev)}
                          className="group inline-flex items-center gap-2 rounded-full border border-brand-800/20 bg-white px-6 py-3 text-sm font-bold text-brand-800 shadow-sm transition-all hover:border-brand-800 hover:bg-brand-800 hover:text-white hover:shadow-md"
                        >
                          {showAll ? (
                            <>
                              <span>Show Less</span>
                              <ChevronUp
                                size={16}
                                className="transition-transform group-hover:-translate-y-0.5"
                              />
                            </>
                          ) : (
                            <>
                              <span>
                                View More ({remainingCount} more{" "}
                                {remainingCount === 1 ? "test" : "tests"})
                              </span>
                              <ChevronDown
                                size={16}
                                className="transition-transform group-hover:translate-y-0.5"
                              />
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Bottom Clinical Disclaimer */}
        <div className="mt-12 flex items-start gap-2.5 rounded-2xl border border-black/10 bg-white/80 p-4 text-xs text-muted sm:text-sm">
          <Info size={16} className="mt-0.5 shrink-0 text-brand-700" />
          <p>
            Test information is general. Please follow the instructions of your
            doctor and the lab regarding fasting or sample collection.
          </p>
        </div>
      </div>
    </section>
  );
}