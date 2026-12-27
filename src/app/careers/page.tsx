import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CULTURE_PILLARS, OPEN_ROLES } from "@/data/studio";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";

export const metadata: Metadata = {
  title: "Careers & Culture | Studio 68",
  description:
    "How our five-person design and engineering collective works and how to collaborate with Studio 68.",
};

export default function CareersPage() {
  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        <MarqueeHeader
          text="The way of Studio 68"
          srTitle="Careers and Engineering Culture at Studio 68"
        />

        {/* Manifesto Section */}
        <section className="relative px-6 py-10 sm:px-10 sm:py-12">
          <div className="max-w-[68ch]">
            <h2
              className="font-editorial m-0 mb-6"
              style={{
                fontSize: "clamp(1.75rem, 2.6vw, 2.35rem)",
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              Strip away the agency overhead.
            </h2>
            <p className="font-editorial text-base sm:text-lg leading-relaxed mb-4">
              No bloated decks, no endless status meetings, and no layer of intermediaries between design, frontend engineering, backend APIs, and DevSecMLOps.
            </p>
            <p className="font-editorial text-base sm:text-lg leading-relaxed m-0">
              We focus on clear architecture, verified browser accessibility, and reproducible deployments.
            </p>
          </div>
          <AnimatedBorders bottom />
        </section>

        {/* Yellow Subhead Bar */}
        <div
          className="relative px-6 sm:px-10 py-5 font-tech text-base sm:text-xl uppercase on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
        >
          <span>HOW WE WORK</span>
          <AnimatedBorders bottom />
        </div>

        {/* 4-Column Dense Architectural Grid (OddCommon /careers pattern) */}
        <section
          aria-label="Culture Pillars"
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {CULTURE_PILLARS.map((pillar) => (
            <article key={pillar.code} className="relative p-6 sm:p-8 flex flex-col justify-between">
              <AnimatedBorders right bottom />
              <div>
                <span
                  className="font-tech block text-xs uppercase mb-3"
                  style={{ color: "var(--mid-color)" }}
                >
                  {pillar.code}
                </span>
                <h3
                  className="font-editorial m-0 mb-4"
                  style={{
                    fontSize: "clamp(1.4rem, 1.9vw, 1.85rem)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                  }}
                >
                  {pillar.title}
                </h3>
                <p className="font-editorial m-0 text-base leading-relaxed">
                  {pillar.summary}
                </p>
              </div>
              <p
                className="font-editorial m-0 mt-4 pt-3 text-sm leading-relaxed"
                style={{ color: "var(--mid-color)" }}
              >
                {pillar.detail}
              </p>
            </article>
          ))}
        </section>

        {/* Open Collaboration Tracks */}
        <div
          className="relative px-6 sm:px-10 py-5 font-tech text-base sm:text-xl uppercase on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
        >
          <span>COLLABORATION TRACKS</span>
          <AnimatedBorders bottom />
        </div>

        <ul className="list-none m-0 p-0">
          {OPEN_ROLES.map((role) => (
            <li key={role.title} className="relative">
              <Link href="/contact" className="float-row" data-cursor="pointer">
                <span>{role.title}</span>
                <span className="hidden md:inline-block">{role.track}</span>
                <span>{role.location} ↗</span>
              </Link>
              <AnimatedBorders bottom />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
