import { useLayoutEffect, useState } from "react";
import { loadScript } from "../lib/loadScript";

declare global {
  interface Window {
    __PORTAL_LEGACY_SCRIPTS__?: boolean;
  }
}

const LEGACY_CHAIN: string[] = [
  "/assets/js/portal-spa-compat.js",
  "/assets/vendor/bootstrap/js/bootstrap.bundle.min.js",
  "/assets/vendor/php-email-form/validate.js",
  "/assets/vendor/aos/aos.js",
  "/assets/vendor/glightbox/js/glightbox.min.js",
  "/assets/vendor/purecounter/purecounter_vanilla.js",
  "/assets/vendor/swiper/swiper-bundle.min.js",
  "https://cdn.jsdelivr.net/npm/apexcharts@3.54.1/dist/apexcharts.min.js",
  "/assets/vendor/imagesloaded/imagesloaded.pkgd.min.js",
  "/assets/vendor/isotope-layout/isotope.pkgd.min.js",
  "/assets/js/main.js",
  "/assets/js/portal-chatbot.js",
  "/assets/js/portal-hero-charts.js",
];

let legacyLoadPromise: Promise<void> | null = null;

function ensureLegacyScripts(): Promise<void> {
  if (window.__PORTAL_LEGACY_SCRIPTS__) return Promise.resolve();
  if (!legacyLoadPromise) {
    legacyLoadPromise = (async () => {
      for (const src of LEGACY_CHAIN) {
        try {
          await loadScript(src);
        } catch (err) {
          console.warn("[portal] legacy script skipped:", src, err);
        }
      }
      window.__PORTAL_LEGACY_SCRIPTS__ = true;
    })();
  }
  return legacyLoadPromise;
}

/**
 * Loads legacy portal scripts once so Swiper, AOS, chatbot, and hero charts keep working.
 */
export function LegacyScriptLoader() {
  const [error, setError] = useState<string | null>(null);

  useLayoutEffect(() => {
    let cancelled = false;
    ensureLegacyScripts().catch((e) => {
      if (!cancelled) {
        setError(e instanceof Error ? e.message : "Script load failed");
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div
        className="alert alert-danger m-3"
        role="alert"
        style={{ position: "fixed", zIndex: 20000, bottom: 0, right: 0, maxWidth: 360 }}
      >
        {error}
      </div>
    );
  }

  return null;
}
