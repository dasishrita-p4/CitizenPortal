import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const NAV = [
  { label: "Home", href: "/", hash: false },
  { label: "About", href: "#about", hash: true },
  { label: "Citizen Services", href: "#services", hash: true },
  { label: "Useful Links", href: "#", hash: false, children: ["Government of Odisha", "NCRB / SCRB", "BPR&D"] },
  { label: "Gallery", href: "#gallary", hash: true },
  { label: "FAQ's", href: "#team", hash: true },
  { label: "Contact", href: "#contact", hash: true },
] as const;

function scrollToHash(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HomeTransparentNav() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 160;
      const sections = ["services", "about", "gallary", "team", "contact", "services-directory"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (y >= top && y < bottom) {
          if (id === "services" || id === "services-directory") setActive("Citizen Services");
          else if (id === "about") setActive("About");
          else if (id === "gallary") setActive("Gallery");
          else if (id === "team") setActive("FAQ's");
          else if (id === "contact") setActive("Contact");
          break;
        }
      }
      if (window.scrollY < 120) setActive("Home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-[1040] w-full bg-white shadow-md">
      {/* Top Utility Bar */}
      <div className="border-b border-slate-200 bg-slate-100 text-[0.7rem] sm:text-xs">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-3 py-1.5 sm:px-5">
          <div className="flex gap-4 font-medium text-slate-600">
            <a href="#main" className="transition hover:text-portal-600">Skip to Main Content</a>
            <a href="#" className="hidden transition hover:text-portal-600 sm:block">Screen Reader Access</a>
          </div>
          <div className="flex items-center gap-3 font-medium text-slate-600">
            <div className="flex">
              <button className="border-r border-slate-300 px-2 transition hover:bg-slate-200">A-</button>
              <button className="border-r border-slate-300 px-2 transition hover:bg-slate-200">A</button>
              <button className="px-2 transition hover:bg-slate-200">A+</button>
            </div>
            <select className="cursor-pointer bg-transparent outline-none transition hover:text-portal-600">
              <option>English</option>
              <option>Odia</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Logos */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-3 py-3 sm:px-5 sm:py-4">
        <a href="#home" className="flex items-center gap-3 sm:gap-4">
          <img
            src="/assets/img/odisha-govt-new-seeklogo.png"
            alt="Odisha Government Logo"
            className="h-12 w-auto object-contain sm:h-16"
            width={64}
            height={64}
            decoding="async"
          />
          <div className="flex flex-col border-l-2 border-slate-300 pl-3 sm:pl-4">
            <h1 className="font-sans text-[0.95rem] font-extrabold uppercase tracking-widest text-slate-900 sm:text-xl">
              Citizen Portal
            </h1>
            <p className="mt-0.5 font-sans text-[0.65rem] font-bold uppercase tracking-[0.18em] text-slate-500 sm:text-sm">
              Government of Odisha
            </p>
          </div>
        </a>

        {/* Right Side: Citizen Portal Logo */}
        <div className="hidden items-center gap-4 sm:flex">
          <div className="flex flex-col items-end pr-4 text-right">
            <p className="font-sans text-[0.7rem] font-bold uppercase tracking-widest text-slate-900 sm:text-sm">
              Odisha Police
            </p>
            <p className="font-sans text-[0.6rem] font-semibold tracking-wider text-slate-500 sm:text-xs">
              e-Services
            </p>
          </div>
          <img
            src="/assets/img/Odisha_Police_Logo.png"
            alt="Citizen Portal Logo"
            className="h-12 w-auto object-contain sm:h-14"
            width={56}
            height={56}
            decoding="async"
          />
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="w-full bg-portal-700 text-white shadow-inner">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-3 sm:px-5">
          {/* Desktop Nav */}
          <div className="hidden items-center lg:flex">
            {NAV.map((item) => {
              const isActive = active === item.label;
              const linkClasses = `block px-5 py-3.5 text-[0.8rem] font-bold uppercase tracking-wide transition-colors border-none outline-none ${
                isActive ? "bg-portal-800 text-sky-300" : "bg-transparent text-white hover:bg-portal-600"
              }`;

              if (item.label === "Useful Links") {
                return (
                  <div key={item.label} className="relative" onMouseLeave={() => setOpenSub(false)}>
                    <button
                      type="button"
                      onMouseEnter={() => setOpenSub(true)}
                      onClick={() => setOpenSub((v) => !v)}
                      className={`flex items-center gap-1.5 ${linkClasses}`}
                    >
                      {item.label}
                      <i className="bi bi-chevron-down text-[0.6rem]" />
                    </button>
                    <AnimatePresence>
                      {openSub && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full z-50 min-w-[240px] border-t-2 border-portal-400 bg-white shadow-xl"
                        >
                          {item.children?.map((c) => (
                            <a
                              key={c}
                              href="#"
                              className="block border-x-0 border-t-0 border-b border-slate-100 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 outline-none transition hover:bg-slate-50 hover:text-portal-600"
                              onClick={() => setOpenSub(false)}
                            >
                              {c}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              if ("hash" in item && item.hash) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActive(item.label);
                      scrollToHash(item.href);
                    }}
                    className={linkClasses}
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <NavLink
                  key={item.label}
                  to="/"
                  end
                  onClick={() => setActive("Home")}
                  className={({ isActive: navActive }) =>
                    `block px-5 py-3.5 text-[0.8rem] font-bold uppercase tracking-wide transition-colors border-none outline-none ${
                      navActive ? "bg-portal-800 text-sky-300" : "bg-transparent text-white hover:bg-portal-600"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          <div className="hidden py-2 lg:block">
            <NavLink
              to="/login"
              className="flex items-center gap-2 rounded bg-white px-5 py-1.5 text-sm font-extrabold tracking-wide text-portal-700 transition hover:bg-sky-50"
            >
              <i className="bi bi-box-arrow-in-right" />
              LOGIN
            </NavLink>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex w-full items-center justify-between py-2.5 lg:hidden">
            <p className="text-sm font-bold uppercase tracking-wider text-white">Menu</p>
            <div className="flex items-center gap-3">
              <NavLink
                to="/login"
                className="rounded bg-white px-3 py-1.5 text-xs font-extrabold text-portal-700 transition hover:bg-sky-50"
              >
                LOGIN
              </NavLink>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="portal-home-mobile-nav"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/20 bg-portal-800 text-white transition hover:bg-portal-600"
                onClick={() => setOpen((v) => !v)}
              >
                <i className={`bi ${open ? "bi-x-lg" : "bi-list"} text-lg`} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="portal-home-mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-portal-600 bg-portal-800 lg:hidden"
            >
              <div className="flex max-h-[70vh] flex-col overflow-y-auto">
                {NAV.map((item) => {
                  if (item.label === "Useful Links") {
                    return (
                      <div key={item.label} className="border-b border-portal-600 py-2">
                        <p className="px-4 text-xs font-bold uppercase tracking-wider text-portal-300">{item.label}</p>
                        {item.children?.map((c) => (
                          <a key={c} href="#" className="mt-1 block px-6 py-2 text-sm font-medium text-white hover:bg-portal-700">
                            {c}
                          </a>
                        ))}
                      </div>
                    );
                  }
                  if ("hash" in item && item.hash) {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        className="border-b border-portal-600 px-4 py-3 text-left text-sm font-semibold uppercase tracking-wide text-white hover:bg-portal-700"
                        onClick={() => {
                          scrollToHash(item.href);
                          setOpen(false);
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  }
                  return (
                    <NavLink
                      key={item.label}
                      to="/"
                      className="border-b border-portal-600 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-portal-700"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
