import { useEffect } from "react";

const CARD_LEFT = "#hero .portal-hero-svg-card";
const CARD_RIGHT = "#hero .portal-events-card.portal-hero-aside-card";

const MAX_SCROLL_OFFSET = 20;
const MAX_TILT = 6;
const TILT_LERP = 0.14;
const POINTER_MUL = 0.92;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function pointerFine(): boolean {
  try {
    return window.matchMedia("(pointer: fine)").matches;
  } catch {
    return true;
  }
}

type Tilt = { rx: number; ry: number; hovering: boolean; px: number; py: number };

/**
 * Homepage #hero — scroll parallax + mouse tilt on the two main showcase cards.
 * Honors reduced motion & skips tilt when pointer is not fine (e.g. touch).
 */
export function useHeroSection3D() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let disposed = false;
    document.body.dataset.portalHero3d = "on";

    const tiltLeft: Tilt = { rx: 0, ry: 0, hovering: false, px: 0, py: 0 };
    const tiltRight: Tilt = { rx: 0, ry: 0, hovering: false, px: 0, py: 0 };

    let lastScroll = window.scrollY;
    let leftEl: HTMLElement | null = null;
    let rightEl: HTMLElement | null = null;
    let rafId = 0;

    const useTiltPointer = pointerFine();

    function pointerTilt(ev: MouseEvent, el: HTMLElement, state: Tilt) {
      const r = el.getBoundingClientRect();
      const x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      const y = ((ev.clientY - r.top) / r.height) * 2 - 1;
      state.px = clamp(x, -1, 1);
      state.py = clamp(y, -1, 1);
      state.hovering = true;
    }

    function clearPointer(state: Tilt) {
      state.px = 0;
      state.py = 0;
      state.hovering = false;
    }

    function scrollYOffset(sign: number) {
      const hero = document.getElementById("hero");
      if (!hero) return 0;
      const rt = hero.getBoundingClientRect();
      const denom = Math.max(window.innerHeight + rt.height * 1.05, 1);
      const entered = clamp((window.innerHeight - rt.top) / denom, 0, 1);
      const amp = clamp((lastScroll / 520) * 44 * entered, -MAX_SCROLL_OFFSET, MAX_SCROLL_OFFSET);
      return amp * sign;
    }

    function stepTilt(state: Tilt) {
      const effective = useTiltPointer && state.hovering;
      const targetX = effective ? -state.py * MAX_TILT * POINTER_MUL : 0;
      const targetY = effective ? state.px * MAX_TILT * POINTER_MUL : 0;
      state.rx += (targetX - state.rx) * TILT_LERP;
      state.ry += (targetY - state.ry) * TILT_LERP;
    }

    function tick() {
      if (disposed) return;
      stepTilt(tiltLeft);
      stepTilt(tiltRight);

      const L = leftEl;
      const R = rightEl;
      if (L && R) {
        const liftL = useTiltPointer && L.matches(":hover") ? -5 : 0;
        const liftR = useTiltPointer && R.matches(":hover") ? -5 : 0;

        const pyLeft = scrollYOffset(-1) + liftL;
        const pyRight = scrollYOffset(0.82) + liftR;

        L.style.willChange = "transform";
        R.style.willChange = "transform";

        L.style.transform = `perspective(1180px) translate3d(0px, ${pyLeft.toFixed(2)}px, 0px) rotateX(${tiltLeft.rx.toFixed(
          4,
        )}deg) rotateY(${tiltLeft.ry.toFixed(4)}deg) scale3d(1.002, 1.002, 1)`;

        R.style.transform = `perspective(1180px) translate3d(0px, ${pyRight.toFixed(2)}px, 0px) rotateX(${tiltRight.rx.toFixed(
          4,
        )}deg) rotateY(${tiltRight.ry.toFixed(4)}deg) scale3d(1.002, 1.002, 1)`;
      }

      rafId = requestAnimationFrame(tick);
    }

    const onMoveL = (e: MouseEvent) => pointerTilt(e, leftEl!, tiltLeft);
    const onLeaveL = () => clearPointer(tiltLeft);
    const onMoveR = (e: MouseEvent) => pointerTilt(e, rightEl!, tiltRight);
    const onLeaveR = () => clearPointer(tiltRight);

    const onScroll = () => {
      lastScroll = window.scrollY;
    };

    let bindRetries = 0;
    let bindTimer: ReturnType<typeof window.setTimeout> | undefined;

    const bind = () => {
      if (disposed) return;
      const Lu = document.querySelector(CARD_LEFT);
      const Ru = document.querySelector(CARD_RIGHT);
      if (!(Lu instanceof HTMLElement) || !(Ru instanceof HTMLElement)) {
        bindRetries += 1;
        if (bindRetries < 120)
          bindTimer = window.setTimeout(() => {
            bindTimer = undefined;
            bind();
          }, 48);
        return;
      }
      leftEl = Lu;
      rightEl = Ru;
      window.addEventListener("scroll", onScroll, { passive: true });

      if (useTiltPointer) {
        leftEl.addEventListener("mousemove", onMoveL);
        leftEl.addEventListener("mouseleave", onLeaveL);
        rightEl.addEventListener("mousemove", onMoveR);
        rightEl.addEventListener("mouseleave", onLeaveR);
      }

      rafId = requestAnimationFrame(tick);
    };

    bind();

    return () => {
      disposed = true;
      if (bindTimer !== undefined) window.clearTimeout(bindTimer);
      cancelAnimationFrame(rafId);
      delete document.body.dataset.portalHero3d;
      window.removeEventListener("scroll", onScroll);
      if (useTiltPointer && leftEl) {
        leftEl.removeEventListener("mousemove", onMoveL);
        leftEl.removeEventListener("mouseleave", onLeaveL);
      }
      if (useTiltPointer && rightEl) {
        rightEl.removeEventListener("mousemove", onMoveR);
        rightEl.removeEventListener("mouseleave", onLeaveR);
      }
      if (leftEl) {
        leftEl.style.transform = "";
        leftEl.style.willChange = "";
      }
      if (rightEl) {
        rightEl.style.transform = "";
        rightEl.style.willChange = "";
      }
    };
  }, []);
}
