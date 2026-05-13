import { motion } from "framer-motion";

const GIF_A = "/assets/gif/characterRequest.gif";
const GIF_B = "/assets/gif/characterConfirmation.gif";

function MarqueeHalf() {
  return (
    <div className="flex h-full w-screen shrink-0">
      <img src={GIF_A} alt="" className="h-full w-1/2 object-cover" decoding="async" />
      <img src={GIF_B} alt="" className="h-full w-1/2 object-cover" decoding="async" />
    </div>
  );
}

export function HomeHeroIgod() {
  return (
    <section
      id="home-hero"
      className="relative min-h-[min(92vh,920px)] w-full overflow-hidden bg-gradient-to-b from-portal-950 via-[#031a3a] to-portal-900"
      aria-label="Welcome"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="flex h-full min-h-[min(92vh,920px)] w-[200%] motion-safe:animate-portal-gif-marquee">
          <MarqueeHalf />
          <MarqueeHalf />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-portal-950/82 via-portal-900/50 to-portal-950/92" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_70%_at_50%_0%,rgba(7,96,201,0.35),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_85%_35%,rgba(34,211,238,0.14),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_10%_60%,rgba(7,96,201,0.18),transparent_48%)]" />

      <div className="relative z-10 mx-auto flex min-h-[min(88vh,860px)] max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-10 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="bg-gradient-to-r from-portal-200 via-white to-portalcyan-300 bg-clip-text font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.28em] text-transparent sm:text-xs md:text-sm">
            Welcome to Odisha Citizen Portal
          </p>
          <h1 className="mt-4 font-sans text-3xl font-extrabold leading-tight text-white [text-shadow:0_2px_24px_rgba(7,96,201,0.45),0_1px_0_rgba(0,0,0,0.35)] sm:text-4xl md:text-5xl">
            One platform for all digital government services
          </h1>
        </motion.div>

      </div>
    </section>
  );
}
