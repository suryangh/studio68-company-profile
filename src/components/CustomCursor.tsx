"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "pointer" | "horizontal">("default");

  useEffect(() => {
    const mqFine = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqFine.matches || mqReduced.matches) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const tick = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${currentX - 14}px, ${currentY - 14}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      if (el?.closest("a[href], button, [data-cursor='pointer']")) {
        setVariant("pointer");
      } else if (el?.closest("[data-cursor='horizontal']")) {
        setVariant("horizontal");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isActive = variant !== "default";

  return (
    <div
      ref={rootRef}
      className="custom-cursor-root"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div className={`custom-cursor-dot ${isActive ? "is-active" : ""}`}>
        {variant === "pointer" && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
        {variant === "horizontal" && (
          <svg width="13" height="12" viewBox="0 0 13 12" fill="none">
            <path d="M1.5 6H11.5M11.5 6L7.5 2M11.5 6L7.5 10" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
      </div>
    </div>
  );
}
