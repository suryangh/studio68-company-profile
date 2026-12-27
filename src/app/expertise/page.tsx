import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CAPABILITIES, PRINCIPLES } from "@/data/studio";
import { AnimatedBorders } from "@/components/AnimatedBorders";

export const metadata: Metadata = {
  title: "Expertise | Studio 68",
  description:
    "Core capabilities and engineering principles of Studio 68: web architecture, DevSecMLOps, design systems, and QA.",
};

export default function ExpertisePage() {
  const bannerRows = [
    { label: "People", align: "left", mask: "o", stamp: "05" },
    { label: "Craft", align: "right", mask: "top-d", stamp: "UI" },
    { label: "Systems", align: "left", mask: "bottom-d", stamp: "ML" },
  ] as const;

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        <h1 className="sr-only">People, Craft, and Systems: Studio 68 Expertise</h1>

        {/* 3-Row Kinetic Alternating Banner (OddCommon /expertise signature) */}
        <section aria-label="Core Pillars Banner" className="relative">
          {bannerRows.map((row) => (
            <div
              key={row.label}
              className={`relative flex items-center justify-between h-[108px] sm:h-[138px] lg:h-[146px] ${
                row.align === "right" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <span
                className="font-editorial px-6 sm:px-10"
                style={{
                  fontSize: "clamp(2.5rem, 5.9vw, 5.3rem)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                {row.label}
              </span>

              <div
                className="relative h-full aspect-square flex items-center justify-center shrink-0 on-yellow"
                style={{ backgroundColor: "var(--accent-color)" }}
                aria-hidden="true"
              >
                <div
                  className="w-[68%] h-[68%] flex items-center justify-center border border-[#252424] bg-[#252424] text-[#f4f4f4]"
                  style={{
                    borderRadius:
                      row.mask === "o"
                        ? "50%"
                        : row.mask === "top-d"
                        ? "0 50% 50% 0"
                        : "50% 0 0 50%",
                  }}
                >
                  <span className="font-tech text-xs tracking-widest">{row.stamp}</span>
                </div>
                <AnimatedBorders left={row.align === "left"} right={row.align === "right"} />
              </div>

              <AnimatedBorders bottom />
            </div>
          ))}
        </section>

        {/* Capabilities 2-Column Block */}
        <section
          aria-label="Our Capabilities"
          className="relative grid grid-cols-1 lg:grid-cols-2"
        >
          {/* Left Geometric Stack Visual */}
          <div className="relative flex items-center justify-center p-10 min-h-[300px]">
            <svg
              viewBox="0 0 360 220"
              className="w-full max-w-[360px] h-auto"
              role="img"
              aria-label="Modular geometric architecture diagram"
            >
              <rect x="130" y="18" width="80" height="80" rx="40" fill="none" stroke="currentColor" strokeOpacity="0.45" />
              <rect x="70" y="98" width="76" height="76" fill="none" stroke="currentColor" strokeOpacity="0.45" />
              <circle cx="184" cy="136" r="38" fill="none" stroke="currentColor" strokeOpacity="0.45" />
              <path d="M222 98H262C282.99 98 300 115.01 300 136C300 156.99 282.99 174 262 174H222V98Z" fill="none" stroke="currentColor" strokeOpacity="0.45" />
              <path d="M70 214A38 38 0 0 1 146 214Z" fill="#ffea28" stroke="#252424" />
              <rect x="146" y="176" width="76" height="38" fill="#ffea28" stroke="#252424" />
              <path d="M222 176H262A38 38 0 0 1 300 214H222Z" fill="#ffea28" stroke="#252424" />
            </svg>
            <AnimatedBorders right bottom />
          </div>

          {/* Right Capability List */}
          <div className="relative flex flex-col justify-between">
            <div>
              <div
                className="relative flex items-center px-6 sm:px-10 h-[56px] font-tech text-xs sm:text-sm uppercase on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                <span>OUR EXPERTISE</span>
                <AnimatedBorders bottom />
              </div>

              <div className="p-6 sm:p-10">
                <h2
                  className="font-editorial m-0 mb-6"
                  style={{
                    fontSize: "clamp(1.65rem, 2.5vw, 2.25rem)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                  }}
                >
                  We build cohesive web products and secure ML infrastructure from scratch.
                </h2>

                <p className="font-tech text-xs uppercase mb-4" style={{ color: "var(--mid-color)" }}>
                  WHAT WE SHIP:
                </p>

                <ul className="list-none m-0 p-0 flex flex-col gap-3">
                  {CAPABILITIES.map((cap, idx) => (
                    <li
                      key={cap}
                      className="flex items-baseline gap-4 font-editorial text-base sm:text-lg"
                    >
                      <span className="font-tech text-xs" style={{ color: "var(--mid-color)" }}>
                        0{idx + 1}
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              href="/work"
              className="relative flex items-center justify-between h-[56px] no-underline"
              style={{ color: "var(--fg-color)" }}
              data-cursor="pointer"
            >
              <AnimatedBorders top bottom />
              <span className="font-tech px-6 sm:px-10 text-xs sm:text-sm uppercase">
                CHECK OUT OUR WORK
              </span>
              <span
                className="flex items-center justify-center h-full aspect-square on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
                aria-hidden="true"
              >
                ↗
              </span>
            </Link>
          </div>
        </section>

        {/* Working With Us Yellow Divider */}
        <div
          className="relative flex items-center px-6 sm:px-10 h-[56px] font-tech text-xs sm:text-sm uppercase on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
        >
          <span>WORKING WITH US</span>
          <AnimatedBorders bottom />
        </div>

        {/* 3 Principles Grid */}
        <section
          aria-label="Engineering Principles"
          className="relative grid grid-cols-1 lg:grid-cols-3"
        >
          {PRINCIPLES.map((item, idx) => (
            <article key={item.index} className="relative flex flex-col">
              <div className="relative flex items-center px-6 sm:px-8 h-[52px] font-tech text-xs uppercase">
                <span>{item.index}</span>
                <AnimatedBorders bottom />
              </div>
              <div className="p-6 sm:p-8 flex-1">
                <h2
                  className="font-editorial m-0 mb-4"
                  style={{
                    fontSize: "clamp(1.5rem, 2.2vw, 2rem)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </h2>
                <p className="font-editorial m-0 text-base leading-relaxed">
                  {item.body}
                </p>
              </div>
              <AnimatedBorders right={idx < 2} bottom />
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
