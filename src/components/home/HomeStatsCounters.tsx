import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target: number, start: boolean, duration = 1.6) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / (duration * 1000));
      const eased = 1 - (1 - p) ** 3;
      setV(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return v;
}

function StatCard({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const n = useCountUp(value, inView);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center shadow-portal backdrop-blur-md"
    >
      <p className="font-sans text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
        {n.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-wider text-sky-100/90">{label}</p>
    </motion.div>
  );
}

export function HomeStatsCounters() {
  return (
    <section className="relative z-10 -mt-6 px-4 sm:px-6" aria-label="Portal statistics">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard label="Total services" value={18} suffix="+" />
        <StatCard label="Certificates issued" value={1250000} suffix="+" />
        <StatCard label="Registered citizens" value={482000} suffix="+" />
      </div>
    </section>
  );
}
