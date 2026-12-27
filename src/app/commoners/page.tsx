import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { TEAM_MEMBERS } from "@/data/team";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { EditorialPortrait } from "@/components/EditorialPortrait";

export const metadata: Metadata = {
  title: "Commoners | Studio 68",
  description:
    "Meet the five engineers and designers behind Studio 68: Muhamad Surya Nugraha, Kevin Septianus Tjahjadi, Tegar Fadillah, M Syahputra Atanggae, and Muhammad Hafid Sukarno.",
};

export default function CommonersPage() {
  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right />

        <MarqueeHeader
          text="com·mon·er / five builders shipping together"
          srTitle="Commoners: Meet the Five Members of Studio 68"
        />

        {/* 2-Column Architectural Directory Grid (OddCommon Split-Tile Pattern) */}
        <section
          aria-label="Studio 68 Team Members"
          className="relative grid grid-cols-1 lg:grid-cols-2"
        >
          {TEAM_MEMBERS.map((member) => (
            <Link
              key={member.slug}
              href={`/commoners/${member.slug}`}
              className="commoner-card min-h-[290px]"
              data-cursor="pointer"
            >
              <AnimatedBorders top bottom left right />

              {/* Left 50%: Monochrome Editorial Portrait (z-[2] stays above ::after curtain) */}
              <div className="relative z-[2] overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px]">
                <div className="commoner-portrait-inner">
                  <EditorialPortrait member={member} />
                </div>
              </div>

              {/* Right 50%: Name, NIM & Role Bio Panel */}
              <div className="commoner-bio-panel p-5 sm:p-7">
                <AnimatedBorders left />
                <div>
                  <span className="font-tech block text-xs uppercase opacity-75 mb-2">
                    NIM {member.nim}
                  </span>
                  <h2
                    className="font-editorial m-0"
                    style={{
                      fontSize: "clamp(1.6rem, 2.25vw, 2.15rem)",
                      fontWeight: 500,
                      lineHeight: 1.18,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {member.name}
                  </h2>
                </div>

                <div className="pt-8">
                  <p className="font-editorial m-0 text-base leading-snug">
                    {member.role}
                  </p>
                </div>
              </div>
            </Link>
          ))}

          {/* 6th Balancing Cell: Direct Link to Collaboration / Careers */}
          <div
            className="relative flex flex-col justify-between p-6 sm:p-8 min-h-[260px] on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <AnimatedBorders top bottom left right />
            <span className="font-tech text-xs uppercase tracking-wider">
              COLLECTIVE ROSTER / 05 OF 05
            </span>
            <div className="my-6">
              <h2
                className="font-editorial m-0"
                style={{
                  fontSize: "clamp(1.75rem, 2.6vw, 2.4rem)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                }}
              >
                Five specialists working directly with every partner.
              </h2>
            </div>
            <Link
              href="/contact"
              className="font-tech inline-flex items-center justify-between pt-4 border-t border-[#252424] text-sm uppercase no-underline text-[#252424] hover:underline underline-offset-4"
              data-cursor="pointer"
            >
              <span>START A CONVERSATION</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        {/* Bottom Careers CTA Section */}
        <section
          aria-label="Collaborate with Studio 68"
          className="relative grid grid-cols-1 lg:grid-cols-2"
        >
          <AnimatedBorders bottom />
          <div className="relative p-6 sm:p-10 flex flex-col justify-between min-h-[220px]">
            <AnimatedBorders right />
            <span
              className="font-tech text-sm uppercase"
              style={{ color: "var(--mid-color)" }}
            >
              WORK WITH THE FIVE OF US
            </span>
            <p className="font-editorial text-base max-w-[42ch] mt-4">
              Every project pairs visual direction, frontend engineering, backend architecture, QA, and DevSecMLOps from day one.
            </p>
          </div>

          <div className="relative flex flex-col justify-between">
            <div className="p-6 sm:p-10">
              <h2
                className="font-editorial m-0"
                style={{
                  fontSize: "clamp(2rem, 4.2vw, 3.8rem)",
                  fontWeight: 300,
                  lineHeight: 1.18,
                  letterSpacing: "-0.02em",
                }}
              >
                Build something durable with Studio 68.
              </h2>
            </div>

            <Link
              href="/careers"
              className="relative flex items-center justify-between h-[60px] no-underline"
              style={{ color: "var(--fg-color)" }}
              data-cursor="pointer"
            >
              <AnimatedBorders top />
              <span className="font-tech px-6 sm:px-10 text-sm uppercase">
                READ HOW WE WORK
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
      </div>
    </div>
  );
}
