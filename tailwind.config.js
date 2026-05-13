/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  important: "#root",
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        portal: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          150: "#d3eafd",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0760c9",
          600: "#0652ab",
          700: "#054a96",
          800: "#002750",
          900: "#001a37",
          950: "#001229",
        },
        portalcyan: {
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
        },
      },
      boxShadow: {
        portal:
          "0 4px 6px -1px rgb(0 39 92 / 0.08), 0 18px 40px -14px rgb(7 96 201 / 0.28), inset 0 1px 0 rgb(255 255 255 / 0.45)",
        "portal-lg":
          "0 8px 16px rgb(0 39 92 / 0.1), 0 28px 56px -12px rgb(7 96 201 / 0.32), inset 0 1px 0 rgb(255 255 255 / 0.55)",
        "portal-glow":
          "0 0 0 1px rgb(34 211 238 / 0.22), 0 12px 40px -8px rgb(7 96 201 / 0.35), inset 0 2px 0 rgb(255 255 255 / 0.4)",
      },
      backgroundImage: {
        "portal-sky":
          "linear-gradient(165deg, #e8f4ff 0%, #eff6ff 40%, #dbeafe 78%, #cfe8fc 100%)",
        "portal-radial":
          "radial-gradient(ellipse 120% 80% at 50% -30%, rgb(186 230 253 / 0.55), transparent 55%), radial-gradient(ellipse 80% 50% at 100% 20%, rgb(103 232 249 / 0.18), transparent 50%), radial-gradient(ellipse 60% 40% at 0% 60%, rgb(7 96 201 / 0.12), transparent 45%)",
        "portal-nav-depth":
          "linear-gradient(180deg, rgb(255 255 255 / 0.12) 0%, transparent 38%), linear-gradient(180deg, #0c5ca5 0%, #0760c9 45%, #054a96 100%)",
      },
      transitionDuration: {
        portal: "380ms",
      },
      keyframes: {
        "portal-gif-marquee": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "portal-search-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "portal-marquee-text": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "portal-gif-marquee": "portal-gif-marquee 55s linear infinite",
        "portal-search-float": "portal-search-float 4.5s ease-in-out infinite",
        "portal-marquee-text": "portal-marquee-text 38s linear infinite",
      },
    },
  },
  plugins: [],
};
