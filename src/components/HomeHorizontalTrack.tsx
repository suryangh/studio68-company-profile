"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { STUDIO_INFO } from "@/data/studio";
import type { TeamMember } from "@/data/team";
import { FEATURED_PROJECTS } from "@/data/projects";
import { AnimatedBorders } from "./AnimatedBorders";
import { HeroInteractiveMark } from "./HeroInteractiveMark";
import { EditorialPortrait } from "./EditorialPortrait";
import { ProjectArtwork } from "./ProjectArtwork";

interface HomeHorizontalTrackProps {
  members: TeamMember[];
  dbConnected: boolean;
  dbError: string | null;
  serverId: string;
}

export function HomeHorizontalTrack({
  members,
  dbConnected,
  dbError,
  serverId,
}: HomeHorizontalTrackProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  // GSAP masked entrance for hero display text (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !heroTextRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal-line", {
        yPercent: 105,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power4.out",
      });
    }, heroTextRef);

    return () => ctx.revert();
  }, []);

  // Desktop vertical wheel -> smooth inertial horizontal scroll (OddCommon pattern)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const mqDesktop = window.matchMedia(
      "(min-aspect-ratio: 1.1 / 1) and (min-width: 1024px) and (min-height: 640px)"
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let targetScroll = el.scrollLeft;
    let rafId = 0;

    const updateProgress = () => {
      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      setScrollPct(Math.round((el.scrollLeft / max) * 100));
    };

    const smoothStep = () => {
      if (!mqDesktop.matches) {
        rafId = 0;
        return;
      }
      const diff = targetScroll - el.scrollLeft;
      if (Math.abs(diff) > 0.5) {
        el.scrollLeft += diff * 0.14;
        updateProgress();
        rafId = window.requestAnimationFrame(smoothStep);
      } else {
        el.scrollLeft = targetScroll;
        updateProgress();
        rafId = 0;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!mqDesktop.matches) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      e.preventDefault();
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      if (reduced) {
        el.scrollLeft = Math.max(0, Math.min(max, el.scrollLeft + delta));
        targetScroll = el.scrollLeft;
        updateProgress();
        return;
      }
      targetScroll = Math.max(0, Math.min(max, targetScroll + delta * 1.15));
      if (!rafId) {
        rafId = window.requestAnimationFrame(smoothStep);
      }
    };

    const onScroll = () => {
      if (!rafId) targetScroll = el.scrollLeft;
      updateProgress();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const nudgeTrack = (dir: -1 | 1) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  return (
    <div
      ref={viewportRef}
      className="home-track-viewport"
      data-cursor="horizontal"
      aria-label="Studio 68 Horizontal Showcase"
    >
      <div className="home-track-inner">
        {/* ================================================================
            CHUNK 1 — HERO (2 Rows on Desktop: Interactive Mark + Case Tile / Giant Statement)
            ================================================================ */}
        <section
          aria-label="Hero"
          className="relative grid grid-cols-1 lg:grid-cols-10 lg:grid-rows-2 lg:h-full lg:w-[1440px] shrink-0"
        >
          {/* Top-Left: Interactive Studio 68 Geometric Sculpture */}
          <div className="relative h-[300px] lg:h-full lg:col-span-5">
            <HeroInteractiveMark />
            <AnimatedBorders right bottom />
          </div>

          {/* Top-Right: Featured Project 1 (Sentinel MLOps Fabric) */}
          <div className="relative h-[280px] lg:h-full lg:col-span-5">
            <Link
              href={`/work/${FEATURED_PROJECTS[0].slug}`}
              className="case-tile w-full h-full"
              data-cursor="pointer"
            >
              <ProjectArtwork project={FEATURED_PROJECTS[0]} variant="card" />
              <div className="case-tile-banner">
                WORK / {FEATURED_PROJECTS[0].shortTitle}
              </div>
            </Link>
            <AnimatedBorders right bottom />
          </div>

          {/* Bottom Row: Giant Kinetic 2-Row Statement + Yellow Geometric D-Mask */}
          <div
            ref={heroTextRef}
            className="relative lg:col-span-10 flex flex-col justify-center overflow-hidden"
          >
            <h1 className="sr-only">
              {STUDIO_INFO.name}: {STUDIO_INFO.taglineTop} {STUDIO_INFO.taglineBottom}
            </h1>

            {/* Statement Row 1 */}
            <div className="relative flex-1 flex items-center px-5 py-6 lg:py-0 lg:pl-10 lg:pr-24">
              <div className="overflow-hidden w-full">
                <span
                  className="hero-reveal-line block font-editorial text-[clamp(2rem,9vw,3rem)] lg:text-[clamp(3rem,7.6vh,5.2rem)] font-normal leading-[1.14] tracking-[-0.02em]"
                >
                  {STUDIO_INFO.taglineTop}
                </span>
              </div>
              <AnimatedBorders bottom />
            </div>

            {/* Statement Row 2 + Yellow Square D-Motif */}
            <div className="relative flex-1 flex items-center justify-end px-5 py-6 lg:py-0 lg:pl-48 lg:pr-10">
              <div
                className="hidden lg:flex items-center justify-center absolute left-0 bottom-0 h-full aspect-square on-yellow"
                style={{ backgroundColor: "var(--accent-color)" }}
                aria-hidden="true"
              >
                <div
                  className="w-[68%] h-[68%] overflow-hidden flex items-center justify-center border"
                  style={{
                    borderColor: "var(--black)",
                    borderTopRightRadius: "50%",
                    borderBottomRightRadius: "50%",
                    backgroundColor: "#252424",
                  }}
                >
                  <span className="font-tech text-xs text-[#f4f4f4] tracking-widest">
                    05 / 68
                  </span>
                </div>
                <AnimatedBorders right />
              </div>

              <div className="overflow-hidden w-full text-left lg:text-right">
                <span
                  className="hero-reveal-line block font-editorial text-[clamp(2rem,9vw,3rem)] lg:text-[clamp(3rem,7.6vh,5.2rem)] font-normal leading-[1.14] tracking-[-0.02em]"
                >
                  {STUDIO_INFO.taglineBottom}
                </span>
              </div>
            </div>

            <AnimatedBorders right bottom />
          </div>
        </section>

        {/* ================================================================
            CHUNK 2 — EDITORIAL COPY BLOCK ("THIS IS US")
            ================================================================ */}
        <section
          aria-label="About Studio 68"
          className="relative flex flex-col justify-between lg:h-full lg:w-[820px] shrink-0"
        >
          {/* Yellow Eyebrow Bar */}
          <div
            className="relative flex items-center px-6 lg:px-10 h-[56px] lg:h-[64px] font-tech text-sm lg:text-base uppercase on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <span>THIS IS US</span>
            <AnimatedBorders bottom />
          </div>

          {/* Middle Copy */}
          <div className="flex-1 flex flex-col justify-center px-6 py-8 lg:px-10 lg:py-8">
            <h2
              className="font-editorial mb-6 lg:mb-8"
              style={{
                fontSize: "clamp(2.1rem, 6.2vh, 4.3rem)",
                fontWeight: 400,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
              }}
            >
              An independent engineering &amp; design studio
            </h2>
            <p
              className="font-editorial max-w-[44ch]"
              style={{
                fontSize: "clamp(1rem, 2.3vh, 1.32rem)",
                lineHeight: 1.58,
                letterSpacing: "0.01em",
              }}
            >
              {STUDIO_INFO.description}
            </p>
            <p
              className="font-editorial max-w-[44ch] mt-4"
              style={{
                fontSize: "clamp(1rem, 2.3vh, 1.32rem)",
                lineHeight: 1.58,
                letterSpacing: "0.01em",
              }}
            >
              {STUDIO_INFO.secondaryDescription}
            </p>
          </div>

          {/* Bottom CTA Bar with Yellow Square Arrow Tile */}
          <Link
            href="/expertise"
            className="relative flex items-center justify-between h-[56px] lg:h-[64px] no-underline group"
            style={{ color: "var(--fg-color)" }}
            data-cursor="pointer"
          >
            <AnimatedBorders top />
            <span className="font-tech px-6 lg:px-10 text-sm lg:text-base uppercase">
              VIEW STUDIO EXPERTISE
            </span>
            <span
              className="relative flex items-center justify-center h-full aspect-square on-yellow transition-transform"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>

          <AnimatedBorders right bottom />
        </section>

        {/* ================================================================
            CHUNK 3 — MEET THE TEAM (.person-tile) + WORK MOSAIC (2 Rows)
            Data anggota ditarik langsung dari MySQL (anggota_kelompok)
            ================================================================ */}
        <section
          aria-label="Selected Work and Commoners"
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-10 lg:grid-rows-2 lg:h-full lg:w-[1720px] shrink-0"
        >
          {/* Row 1 Col 1-2: Member 1 from DB */}
          <div className="relative h-[340px] lg:h-full lg:col-span-2">
            {members[0] ? (
              <Link
                href={`/commoners/${members[0].slug}`}
                className="person-tile"
                data-cursor="pointer"
              >
                <div className="person-tile-media">
                  <EditorialPortrait member={members[0]} compact />
                </div>
                <div className="person-tile-overlay">
                  <span className="person-tile-line text-sm lg:text-base font-medium">
                    {members[0].name}
                  </span>
                  <span className="person-tile-line person-tile-role text-xs lg:text-sm">
                    {members[0].peran || "Mahasiswa"} / {members[0].nim}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="w-full h-full flex flex-col justify-between p-5 font-tech text-xs uppercase">
                <span>MYSQL STATUS: {dbConnected ? "EMPTY" : "OFFLINE"}</span>
                <p className="font-editorial text-sm normal-case m-0" style={{ color: "var(--mid-color)" }}>
                  {dbConnected
                    ? "Belum ada data anggota di tabel anggota_kelompok."
                    : `Database belum terhubung${dbError ? ` (${dbError})` : ""}.`}
                </p>
                <Link href="/dashboard" className="underline" style={{ color: "var(--fg-color)" }}>
                  KELOLA DI DASHBOARD
                </Link>
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Row 1 Col 3-6: Featured Project 2 (Monolith Editorial System) */}
          <div className="relative h-[300px] lg:h-full sm:col-span-2 lg:col-span-4">
            <Link
              href={`/work/${FEATURED_PROJECTS[1].slug}`}
              className="case-tile w-full h-full"
              data-cursor="pointer"
            >
              <ProjectArtwork project={FEATURED_PROJECTS[1]} variant="card" />
              <div className="case-tile-banner">
                WORK / {FEATURED_PROJECTS[1].shortTitle}
              </div>
            </Link>
            <AnimatedBorders right bottom />
          </div>

          {/* Row 1 Col 7-8: Member 2 from DB */}
          <div className="relative h-[340px] lg:h-full lg:col-span-2">
            {members[1] ? (
              <Link
                href={`/commoners/${members[1].slug}`}
                className="person-tile"
                data-cursor="pointer"
              >
                <div className="person-tile-media">
                  <EditorialPortrait member={members[1]} compact />
                </div>
                <div className="person-tile-overlay">
                  <span className="person-tile-line text-sm lg:text-base font-medium">
                    {members[1].name}
                  </span>
                  <span className="person-tile-line person-tile-role text-xs lg:text-sm">
                    {members[1].peran || "Mahasiswa"} / {members[1].nim}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-5 font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
                SLOT 02 / MENUNGGU DATA DB
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Row 1 Col 9-10: Member 3 from DB */}
          <div className="relative h-[340px] lg:h-full lg:col-span-2">
            {members[2] ? (
              <Link
                href={`/commoners/${members[2].slug}`}
                className="person-tile"
                data-cursor="pointer"
              >
                <div className="person-tile-media">
                  <EditorialPortrait member={members[2]} compact />
                </div>
                <div className="person-tile-overlay">
                  <span className="person-tile-line text-sm lg:text-base font-medium">
                    {members[2].name}
                  </span>
                  <span className="person-tile-line person-tile-role text-xs lg:text-sm">
                    {members[2].peran || "Mahasiswa"} / {members[2].nim}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-5 font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
                SLOT 03 / MENUNGGU DATA DB
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Row 2 Col 1-2: Member 4 from DB */}
          <div className="relative h-[340px] lg:h-full lg:col-span-2">
            {members[3] ? (
              <Link
                href={`/commoners/${members[3].slug}`}
                className="person-tile"
                data-cursor="pointer"
              >
                <div className="person-tile-media">
                  <EditorialPortrait member={members[3]} compact />
                </div>
                <div className="person-tile-overlay">
                  <span className="person-tile-line text-sm lg:text-base font-medium">
                    {members[3].name}
                  </span>
                  <span className="person-tile-line person-tile-role text-xs lg:text-sm">
                    {members[3].peran || "Mahasiswa"} / {members[3].nim}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-5 font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
                SLOT 04 / MENUNGGU DATA DB
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Row 2 Col 3-4: Member 5 from DB */}
          <div className="relative h-[340px] lg:h-full lg:col-span-2">
            {members[4] ? (
              <Link
                href={`/commoners/${members[4].slug}`}
                className="person-tile"
                data-cursor="pointer"
              >
                <div className="person-tile-media">
                  <EditorialPortrait member={members[4]} compact />
                </div>
                <div className="person-tile-overlay">
                  <span className="person-tile-line text-sm lg:text-base font-medium">
                    {members[4].name}
                  </span>
                  <span className="person-tile-line person-tile-role text-xs lg:text-sm">
                    {members[4].peran || "Mahasiswa"} / {members[4].nim}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-5 font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
                SLOT 05 / MENUNGGU DATA DB
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Row 2 Col 5-8: Featured Project 3 (Pulse Telemetry Console) */}
          <div className="relative h-[300px] lg:h-full sm:col-span-2 lg:col-span-4">
            <Link
              href={`/work/${FEATURED_PROJECTS[2].slug}`}
              className="case-tile w-full h-full"
              data-cursor="pointer"
            >
              <ProjectArtwork project={FEATURED_PROJECTS[2]} variant="card" />
              <div className="case-tile-banner">
                WORK / {FEATURED_PROJECTS[2].shortTitle}
              </div>
            </Link>
            <AnimatedBorders right bottom />
          </div>

          {/* Row 2 Col 9-10: Directory Shortcut Tile to /commoners */}
          <div
            className="relative h-[220px] lg:h-full sm:col-span-2 lg:col-span-2 flex flex-col justify-between p-6 on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <span className="font-tech text-xs uppercase tracking-wider">
              MYSQL ROSTER / {String(members.length).padStart(2, "0")} MEMBERS ({serverId})
            </span>
            <Link
              href="/commoners"
              className="font-editorial text-2xl lg:text-3xl font-medium leading-tight no-underline text-[#252424] hover:underline underline-offset-4"
              data-cursor="pointer"
            >
              View Commoners &amp; DB Table ↗
            </Link>
            <AnimatedBorders right bottom />
          </div>
        </section>

        {/* ================================================================
            CHUNK 4 — COMPACT PRACTICE NOTE BLOCK
            ================================================================ */}
        <section
          aria-label="Engineering Practice"
          className="relative flex flex-col justify-between lg:h-full lg:w-[440px] shrink-0"
        >
          <div
            className="relative flex items-center px-6 lg:px-9 h-[56px] lg:h-[64px] font-tech text-sm uppercase on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <span>PRACTICE</span>
            <AnimatedBorders bottom />
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 py-8 lg:px-9">
            <h2
              className="font-editorial mb-5"
              style={{
                fontSize: "clamp(1.75rem, 4.2vh, 2.5rem)",
                fontWeight: 500,
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
              }}
            >
              Built with DevSecMLOps discipline
            </h2>
            <p
              className="font-editorial"
              style={{
                fontSize: "clamp(0.95rem, 2vh, 1.15rem)",
                lineHeight: 1.55,
              }}
            >
              Design tokens, accessible frontend code, backend contracts, and CI/CD security checks ship together in one repository.
            </p>
          </div>

          <Link
            href="/work"
            className="relative flex items-center justify-between h-[56px] lg:h-[64px] no-underline"
            style={{ color: "var(--fg-color)" }}
            data-cursor="pointer"
          >
            <AnimatedBorders top />
            <span className="font-tech px-6 lg:px-9 text-sm uppercase">
              INSPECT ALL CASE STUDIES
            </span>
            <span
              className="flex items-center justify-center h-full aspect-square on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              aria-hidden="true"
            >
              ↗
            </span>
          </Link>

          <AnimatedBorders right bottom />
        </section>

        {/* ================================================================
            CHUNK 5 — REACH OUT / CONTACT END BLOCK
            ================================================================ */}
        <section
          aria-label="Reach Out"
          className="relative flex flex-col justify-between lg:h-full lg:w-[820px] shrink-0"
        >
          <div
            className="relative flex items-center px-6 lg:px-10 h-[56px] lg:h-[64px] font-tech text-sm lg:text-base uppercase on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <span>LET&apos;S BUILD SOMETHING TOGETHER</span>
            <AnimatedBorders bottom />
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 py-8 lg:px-10">
            <h2
              className="font-editorial mb-6"
              style={{
                fontSize: "clamp(2.25rem, 6.2vh, 4.3rem)",
                fontWeight: 400,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
              }}
            >
              Reach Out
            </h2>
            <p
              className="font-editorial mb-6 max-w-[40ch]"
              style={{
                fontSize: "clamp(1rem, 2.2vh, 1.3rem)",
                lineHeight: 1.55,
              }}
            >
              Direct line to the five engineers and designers at Studio 68. No sales funnel.
            </p>
            <div className="flex flex-col gap-3 font-editorial text-base lg:text-xl">
              <p className="m-0">
                Work with us:{" "}
                <a
                  href={`mailto:${STUDIO_INFO.contactEmail}`}
                  className="underline underline-offset-4"
                  style={{ color: "var(--fg-color)" }}
                >
                  {STUDIO_INFO.contactEmail}
                </a>
              </p>
              <p className="m-0">
                Collaborate:{" "}
                <a
                  href={`mailto:${STUDIO_INFO.careersEmail}`}
                  className="underline underline-offset-4"
                  style={{ color: "var(--fg-color)" }}
                >
                  {STUDIO_INFO.careersEmail}
                </a>
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="relative flex items-center justify-between h-[56px] lg:h-[64px] no-underline"
            style={{ color: "var(--fg-color)" }}
            data-cursor="pointer"
          >
            <AnimatedBorders top />
            <span className="font-tech px-6 lg:px-10 text-sm lg:text-base uppercase">
              OPEN CONTACT PAGE
            </span>
            <span
              className="flex items-center justify-center h-full aspect-square on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>

          <AnimatedBorders right bottom />
        </section>
      </div>

      {/* Desktop Keyboard & Click Track Controls + Progress Readout (R-32) */}
      <div
        className="hidden lg:flex items-center gap-2 fixed right-10 z-50"
        style={{ bottom: "calc(var(--header-height) + 14px)" }}
      >
        <span
          className="font-tech text-xs px-2.5 py-1.5 border"
          style={{
            backgroundColor: "var(--bg-color)",
            borderColor: "var(--border-color)",
            color: "var(--fg-color)",
          }}
          aria-live="polite"
        >
          SCROLL {String(scrollPct).padStart(2, "0")}%
        </span>
        <button
          type="button"
          onClick={() => nudgeTrack(-1)}
          aria-label="Scroll showcase left"
          className="font-tech w-9 h-9 flex items-center justify-center border"
          style={{
            backgroundColor: "var(--bg-color)",
            borderColor: "var(--fg-color)",
            color: "var(--fg-color)",
          }}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => nudgeTrack(1)}
          aria-label="Scroll showcase right"
          className="font-tech w-9 h-9 flex items-center justify-center border on-yellow"
          style={{
            backgroundColor: "var(--accent-color)",
            borderColor: "var(--black)",
            color: "var(--black)",
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}
