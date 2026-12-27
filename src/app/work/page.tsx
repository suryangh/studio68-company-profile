import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { FEATURED_PROJECTS, OTHER_PROJECTS } from "@/data/projects";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { OtherWorkFloatList } from "@/components/OtherWorkFloatList";

export const metadata: Metadata = {
  title: "Work | Studio 68",
  description:
    "Selected case studies and engineering showcases from Studio 68 covering DevSecMLOps, editorial design systems, and web platforms.",
};

export default function WorkPage() {
  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right />

        <MarqueeHeader text="Selected Work" srTitle="Selected Work by Studio 68" />

        {/* Featured Work List — 55% / 45% Asymmetric Split + 32:9 Media */}
        <section aria-label="Featured Case Studies">
          <ol className="list-none m-0 p-0">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.slug} className="relative">
                <Link
                  href={`/work/${project.slug}`}
                  className="block no-underline group"
                  style={{ color: "var(--fg-color)" }}
                  data-cursor="pointer"
                >
                  {/* Top Split Row: 55% Title / 45% Yellow Summary + Meta */}
                  <div className="flex flex-col lg:flex-row relative">
                    <div className="relative lg:w-[55%] flex items-center p-6 sm:p-10">
                      <h2
                        className="font-editorial m-0 group-hover:underline underline-offset-8 decoration-1"
                        style={{
                          fontSize: "clamp(2.2rem, 5.2vw, 4.75rem)",
                          fontWeight: 400,
                          lineHeight: 1.15,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {project.title}
                      </h2>
                      <AnimatedBorders right bottom />
                    </div>

                    <div className="relative lg:w-[45%] flex flex-col">
                      {/* Yellow Description Panel */}
                      <div
                        className="relative p-5 sm:p-6 on-yellow"
                        style={{
                          backgroundColor: "var(--accent-color)",
                          color: "var(--black)",
                        }}
                      >
                        <p className="font-editorial m-0 text-base sm:text-lg leading-relaxed">
                          {project.summary}
                        </p>
                        <AnimatedBorders bottom />
                      </div>

                      {/* Client Row */}
                      <div className="relative flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-4 font-tech text-sm uppercase">
                        <span style={{ color: "var(--mid-color)" }}>CLIENT:</span>
                        <span>{project.client}</span>
                        <AnimatedBorders bottom />
                      </div>

                      {/* Services Pill Row */}
                      <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-3 px-5 sm:px-6 py-4 font-tech text-sm uppercase">
                        <span style={{ color: "var(--mid-color)" }}>SERVICES:</span>
                        <ul className="flex flex-wrap sm:justify-end gap-1.5 list-none m-0 p-0">
                          {project.services.map((service) => (
                            <li key={service} className="service-tag">
                              {service}
                            </li>
                          ))}
                        </ul>
                        <AnimatedBorders bottom />
                      </div>
                    </div>
                  </div>

                  {/* Ultrawide 32:9 Showcase Media Strip */}
                  <div className="relative w-full aspect-[16/9] sm:aspect-[32/9] overflow-hidden">
                    <ProjectArtwork project={project} variant="wide" />
                    <AnimatedBorders bottom />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Other Work Section */}
        <section aria-label="Other Work" className="mt-8">
          <div className="relative">
            <AnimatedBorders top />
            <MarqueeHeader text="Other Work" srTitle="Other Engineering Experiments" />
          </div>
          <OtherWorkFloatList projects={OTHER_PROJECTS} />
        </section>
      </div>
    </div>
  );
}
