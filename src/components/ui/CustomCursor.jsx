import React, { useEffect, useRef, useState } from "react";

/**
 * CustomCursor
 * Desktop fine-pointer cursor:
 * - Only activates when `(hover: hover) and (pointer: fine)` and not `prefers-reduced-motion`.
 * - Exact 6px dot + smooth lerp (0.18) 34px ring via transform: translate3d only.
 * - States: interactive (~1.6x + subtle fill), project (~72px + "View" label), press (0.9x), input/textarea/select (hidden -> native I-beam).
 */
export function CustomCursor({ enabled = true }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  const [isEligible, setIsEligible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const check = () => {
      setIsEligible(enabled && hoverQuery.matches && !motionQuery.matches);
    };

    check();
    hoverQuery.addEventListener("change", check);
    motionQuery.addEventListener("change", check);
    return () => {
      hoverQuery.removeEventListener("change", check);
      motionQuery.removeEventListener("change", check);
    };
  }, [enabled]);

  useEffect(() => {
    const html = document.documentElement;
    if (!isEligible) {
      html.classList.remove("custom-cursor-active");
      return;
    }

    html.classList.add("custom-cursor-active");

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringScale = 1;
    let targetScale = 1;
    let hasMoved = false;
    let isPressed = false;
    let isOverInput = false;
    let hoverMode = "default"; // "default" | "interactive" | "project"
    let rafId = null;

    const resolveHoverTarget = (target) => {
      if (!target || !(target instanceof Element)) return { mode: "default", input: false };
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        return { mode: "default", input: true };
      }
      if (target.closest("[data-cursor='project']")) {
        return { mode: "project", input: false };
      }
      if (target.closest("a, button, [role='button'], [data-cursor='interactive']")) {
        return { mode: "interactive", input: false };
      }
      return { mode: "default", input: false };
    };

    const syncTargetState = (target) => {
      const next = resolveHoverTarget(target);
      isOverInput = next.input;
      hoverMode = next.mode;

      if (isPressed) {
        targetScale = 0.9;
      } else if (hoverMode === "project") {
        targetScale = 2.12; // ~72px on a 34px base ring
      } else if (hoverMode === "interactive") {
        targetScale = 1.6;
      } else {
        targetScale = 1;
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        ringX = mouseX;
        ringY = mouseY;
      }
      syncTargetState(e.target);
    };

    const onMouseDown = () => {
      isPressed = true;
      targetScale = 0.9;
    };

    const onMouseUp = (e) => {
      isPressed = false;
      syncTargetState(e.target);
    };

    const onMouseLeave = () => {
      hasMoved = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const render = () => {
      rafId = requestAnimationFrame(render);

      if (!hasMoved || isOverInput) {
        dot.style.opacity = "0";
        ring.style.opacity = "0";
        return;
      }

      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ringScale += (targetScale - ringScale) * (isPressed ? 0.55 : 0.22);

      dot.style.opacity = hoverMode === "project" ? "0" : "1";
      ring.style.opacity = "1";

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0) scale(${
        isPressed ? 0.85 : 1
      })`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate3d(-50%, -50%, 0) scale(${ringScale.toFixed(
        3
      )})`;

      if (hoverMode === "project") {
        ring.dataset.state = "project";
        label.style.opacity = "1";
      } else if (hoverMode === "interactive") {
        ring.dataset.state = "interactive";
        label.style.opacity = "0";
      } else {
        ring.dataset.state = "default";
        label.style.opacity = "0";
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      html.classList.remove("custom-cursor-active");
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isEligible]);

  if (!isEligible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden="true"
    >
      {/* 6px crisp pointer dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)] opacity-0 transition-opacity duration-150 will-change-transform"
      />
      {/* 34px lerp-following ring */}
      <div
        ref={ringRef}
        data-state="default"
        className="fixed top-0 left-0 w-[34px] h-[34px] rounded-full border border-[var(--accent)]/50 opacity-0 flex items-center justify-center transition-[opacity,background-color,border-color] duration-200 will-change-transform data-[state=interactive]:bg-[var(--accent)]/10 data-[state=interactive]:border-[var(--accent)]/70 data-[state=project]:bg-[var(--accent)] data-[state=project]:border-[var(--accent)]"
      >
        <span
          ref={labelRef}
          className="text-[7px] font-sans font-semibold tracking-wider uppercase text-[var(--accent-contrast)] opacity-0 transition-opacity duration-150 select-none"
        >
          View
        </span>
      </div>
    </div>
  );
}

export default CustomCursor;
