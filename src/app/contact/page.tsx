import React from "react";
import type { Metadata } from "next";
import { STUDIO_INFO } from "@/data/studio";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Studio 68",
  description:
    "Reach the five-person design and engineering team at Studio 68 directly.",
};

export default function ContactPage() {
  const locations = [
    { ...STUDIO_INFO.locationPrimary, coords: "6.9733° S, 107.6303° E", code: "BDG" },
    { ...STUDIO_INFO.locationSecondary, coords: "UTC+7 / ASYNC", code: "IDN" },
  ];

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        <MarqueeHeader
          text="Hello / Halo / What's up / Hi"
          srTitle="Contact Studio 68"
        />

        {/* Direct 2-Column Inquiry Row (OddCommon /contact pattern) */}
        <section
          aria-label="Direct Contact Channels"
          className="relative grid grid-cols-1 md:grid-cols-2"
        >
          <div className="relative p-6 sm:p-10">
            <h2
              className="font-editorial m-0 mb-5"
              style={{
                fontSize: "clamp(1.65rem, 2.5vw, 2.25rem)",
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              New Projects
            </h2>
            <a
              href={`mailto:${STUDIO_INFO.contactEmail}`}
              className="font-editorial text-base sm:text-lg underline underline-offset-4"
              style={{ color: "var(--fg-color)" }}
            >
              {STUDIO_INFO.contactEmail}
            </a>
            <AnimatedBorders right bottom />
          </div>

          <div className="relative p-6 sm:p-10">
            <h2
              className="font-editorial m-0 mb-5"
              style={{
                fontSize: "clamp(1.65rem, 2.5vw, 2.25rem)",
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              Collaborations &amp; Research
            </h2>
            <a
              href={`mailto:${STUDIO_INFO.careersEmail}`}
              className="font-editorial text-base sm:text-lg underline underline-offset-4"
              style={{ color: "var(--fg-color)" }}
            >
              {STUDIO_INFO.careersEmail}
            </a>
            <AnimatedBorders bottom />
          </div>
        </section>

        {/* Interactive Project Brief Form */}
        <section aria-label="Send a Project Brief">
          <div
            className="relative px-6 sm:px-10 py-4 font-tech text-xs sm:text-sm uppercase on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <span>DIRECT BRIEF COMPOSER</span>
            <AnimatedBorders bottom />
          </div>
          <ContactForm />
        </section>

        {/* 50/50 Office Location Split Modules */}
        <section aria-label="Studio Locations">
          {locations.map((loc) => (
            <div
              key={loc.eyebrow}
              className="relative grid grid-cols-1 lg:grid-cols-2"
            >
              <div className="relative flex flex-col">
                <div
                  className="relative flex items-center px-6 sm:px-10 h-[56px] font-tech text-xs sm:text-sm uppercase on-yellow"
                  style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
                >
                  <span>{loc.eyebrow}</span>
                  <AnimatedBorders bottom />
                </div>

                <div className="p-6 sm:p-10 flex-1 flex flex-col justify-between min-h-[240px]">
                  <h2
                    className="font-editorial m-0 mb-6"
                    style={{
                      fontSize: "clamp(1.65rem, 2.5vw, 2.25rem)",
                      fontWeight: 500,
                      lineHeight: 1.2,
                    }}
                  >
                    {loc.headline}
                  </h2>
                  <address className="not-italic font-editorial text-base leading-relaxed">
                    {loc.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>
                <AnimatedBorders right bottom />
              </div>

              {/* Architectural Coordinate Visual (R-23 honest geometric graphic) */}
              <div
                className="relative min-h-[260px] flex flex-col justify-between p-6 sm:p-10"
                style={{ backgroundColor: "#252424", color: "#f4f4f4" }}
              >
                <div className="flex items-center justify-between font-tech text-xs uppercase text-[#c8c8c8]">
                  <span>STUDIO COORDINATES</span>
                  <span>{loc.coords}</span>
                </div>
                <div className="my-8 flex items-center justify-center">
                  <span
                    className="font-editorial font-light tracking-tight"
                    style={{ fontSize: "clamp(3.5rem, 7vw, 6.5rem)", color: "#ffea28" }}
                  >
                    {loc.code}
                  </span>
                </div>
                <div className="flex items-center justify-between font-tech text-xs uppercase text-[#c8c8c8]">
                  <span>STUDIO 68 COLLECTIVE</span>
                  <span>INDONESIA</span>
                </div>
                <AnimatedBorders bottom />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
