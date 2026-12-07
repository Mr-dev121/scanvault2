import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

/* ============================================================
 * Preloader — full-screen loading page (~1 second)
 *
 * Timeline:
 *   0 → 450ms  : progress 0% → 100% (ease-out)
 *   0 → 500ms  : rings spin, logo pulses, scroll locked
 *   500 → 900ms: fade out
 *   ~900ms     : unmounted, onComplete fires
 * ============================================================ */

const TIMING = {
  MIN_DISPLAY: 500,   // time visible before fade (ms)
  FADE_DURATION: 400, // fade length — MUST match CSS transition
  PROGRESS_SPEED: 450, // time for bar to hit 100% (ms)
};

const INITIAL_STATE = Object.freeze({
  progress: 0,
  phase: "visible", // 'visible' | 'fading' | 'done'
});

export default function Preloader({
  brand = "ScanVault",
  tagline = "Secure Document Intelligence",
  message = "Preparing your workspace",
  logoSrc = "/assets/images/loading-image/logo.png",
  onComplete,
}) {
  const [{ progress, phase }, setState] = useState(INITIAL_STATE);
  const completedRef = useRef(false);

  /* ---------- Fast progress: 0 → 100% ---------- */
  useEffect(() => {
    if (phase !== "visible") return undefined;

    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const t = Math.min((now - start) / TIMING.PROGRESS_SPEED, 1);
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
      const value = Math.round(eased * 100);

      setState((prev) =>
        prev.progress === value ? prev : { ...prev, progress: value }
      );

      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  /* ---------- Fade → unmount ---------- */
  useEffect(() => {
    if (phase !== "visible") return undefined;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;

      setState((prev) => ({ ...prev, progress: 100, phase: "fading" }));

      setTimeout(() => {
        setState((prev) => ({ ...prev, phase: "done" }));
        onComplete?.();
      }, TIMING.FADE_DURATION);
    };

    const timer = setTimeout(finish, TIMING.MIN_DISPLAY);
    return () => clearTimeout(timer);
  }, [phase, onComplete]);

  /* ---------- Scroll lock ---------- */
  useEffect(() => {
    if (phase === "done") return undefined;

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader${phase === "fading" ? " preloader--fading" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${brand}`}
      data-phase={phase}
    >
      <div className="preloader__inner">

        {/* ── Visual ── */}
        <div className="preloader__visual" aria-hidden="true">
          <span className="preloader__ring preloader__ring--outer" />
          <span className="preloader__ring preloader__ring--inner" />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhWG-X-suCWPSh_zmv6R-41DFPZJyL1PTitLvfj15dVw&s=10"
            alt=""
            className="preloader__logo"
            draggable="false"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* ── Copy ── */}
        <p className="preloader__eyebrow">{tagline}</p>
        <h1 className="preloader__brand">{brand}</h1>
        <p className="preloader__message" aria-hidden="true">{message}</p>

        {/* ── Progress ── */}
        <div
          className="preloader__bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Loading progress"
        >
          <span
            className="preloader__bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="preloader__percent" aria-hidden="true">
          {progress}%
        </span>
      </div>
    </div>
  );
}
