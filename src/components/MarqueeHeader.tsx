"use client";

import React, { useState } from "react";
import { AnimatedBorders } from "./AnimatedBorders";

interface MarqueeHeaderProps {
  text: string;
  srTitle?: string;
}

export function MarqueeHeader({ text, srTitle }: MarqueeHeaderProps) {
  const [paused, setPaused] = useState(false);

  const items = [0, 1, 2, 3, 4, 5];

  return (
    <div
      className="relative w-full overflow-hidden on-yellow"
      style={{
        backgroundColor: "var(--accent-color)",
        color: "var(--black)",
      }}
    >
      <h1 className="sr-only">{srTitle || text}</h1>

      <div
        className="flex items-center overflow-hidden"
        style={{ height: "clamp(84px, 10vw, 148px)" }}
        aria-hidden="true"
      >
        <div className={`marquee-track ${paused ? "is-paused" : ""}`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {items.map((idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="font-editorial whitespace-nowrap inline-flex items-center"
                  style={{
                    fontSize: "clamp(2.25rem, 5.9vw, 5.3rem)",
                    fontWeight: 400,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.15,
                    paddingLeft: "clamp(1.25rem, 2.5vw, 2.5rem)",
                  }}
                >
                  <span>{text}</span>
                  <span
                    style={{
                      paddingLeft: "clamp(1.25rem, 2.5vw, 2.5rem)",
                      opacity: 0.72,
                    }}
                  >
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Explicit pause/play control for continuous motion (R-39) */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? `Resume ${text} marquee` : `Pause ${text} marquee`}
        aria-pressed={paused}
        className="font-tech absolute right-3 bottom-2 z-30 inline-flex items-center justify-center px-2.5 min-h-[36px] min-w-[44px] text-[11px] uppercase tracking-wider border border-[#252424] bg-[#ffea28] text-[#252424] hover:bg-[#252424] hover:text-[#ffea28] transition-colors"
      >
        {paused ? "Play" : "Pause"}
      </button>

      <AnimatedBorders bottom />
    </div>
  );
}
