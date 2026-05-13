import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "Police", "Revenue & Land", "Welfare", "Utility"];

const SERVICES: { name: string; icon: string; category: string }[] = [
  { name: "Character Certificate", icon: "bi-award", category: "Police" },
  { name: "Birth Certificate", icon: "bi-person-badge", category: "Revenue & Land" },
  { name: "Income Certificate", icon: "bi-cash-coin", category: "Revenue & Land" },
  { name: "Caste Certificate", icon: "bi-people", category: "Revenue & Land" },
  { name: "Police Verification", icon: "bi-shield-check", category: "Police" },
  { name: "Land Records", icon: "bi-geo-alt", category: "Revenue & Land" },
  { name: "Pension Services", icon: "bi-wallet2", category: "Welfare" },
  { name: "Scholarship Services", icon: "bi-mortarboard", category: "Welfare" },
  { name: "Ration Card", icon: "bi-credit-card-2-front", category: "Welfare" },
  { name: "Water Bill", icon: "bi-droplet", category: "Utility" },
  { name: "Electricity Bill", icon: "bi-lightning-charge", category: "Utility" },
  { name: "Grievance Portal", icon: "bi-megaphone", category: "All" }, 
  { name: "Missing Person", icon: "bi-person-exclamation", category: "Police" },
  { name: "E-FIR", icon: "bi-file-earmark-text", category: "Police" },
  { name: "Tenant Verification", icon: "bi-house-check", category: "Police" },
  { name: "Employee Verification", icon: "bi-person-vcard", category: "Police" },
];

export function HomeOnlineServicesGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredServices = SERVICES.filter(
    (s) => activeCategory === "All" || s.category === activeCategory || (s.category === "All" && activeCategory === "All")
  );

  // Note: Grievance Portal is category "All", so it only shows in "All" unless we want it everywhere. 
  // If we want Grievance to only show in "All", the above logic works.

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-28 bg-gradient-to-b from-slate-100 to-slate-50 px-4 pb-6 pt-14 sm:px-6 sm:pb-10 sm:pt-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex justify-center">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-gradient-to-r from-white/95 via-sky-50 to-white/95 px-8 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-portal-800 shadow-portal-lg backdrop-blur-md transition hover:shadow-portal-glow"
          >
            <i className="bi bi-grid-3x3-gap text-base" aria-hidden="true" />
            Online services
            <i className={`bi bi-chevron-${isExpanded ? 'up' : 'down'} ml-2`} aria-hidden="true" />
          </motion.button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 text-center font-sans text-sm font-medium text-slate-600"
          id="services-grid"
        >
          Explore digital services by category
        </motion.h2>

        {/* Categories Navigation */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-5 py-2 text-sm font-bold transition-all ${
                  isActive
                    ? "bg-portal-600 text-white shadow-md"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-portal-400 hover:text-portal-600"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((s, i) => (
              <motion.a
                key={s.name}
                href="#services-directory"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_8px_30px_-8px_rgba(7,96,201,0.18)] transition-shadow hover:border-sky-300/80 hover:shadow-[0_16px_44px_-10px_rgba(7,96,201,0.35)]"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-400/10 via-transparent to-portal-500/10" />
                </div>
                <div className="relative flex items-start gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-portal-600 text-xl text-white shadow-md">
                    <i className={`bi ${s.icon}`} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-sans text-sm font-bold leading-snug text-slate-900">{s.name}</h3>
                    <p className="mt-1 font-sans text-xs text-slate-500">{s.category} Service</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
