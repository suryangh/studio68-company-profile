import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getMemberBySlug } from "@/data/team";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { MarqueeHeader } from "@/components/MarqueeHeader";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | Studio 68" };
  return {
    title: `${project.title} | Studio 68`,
    description: project.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        {/* 55% / 45% Case Study Landing Hero */}
        <section aria-label="Case Study Overview" className="flex flex-col lg:flex-row relative">
          <div className="relative lg:w-[55%] flex flex-col justify-center p-6 sm:p-10">
            <span
              className="font-tech text-xs uppercase mb-3"
              style={{ color: "var(--mid-color)" }}
            >
              {project.category} / {project.year}
            </span>
            <h1
              className="font-editorial m-0"
              style={{
                fontSize: "clamp(2.4rem, 5.4vw, 4.9rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              {project.title}
            </h1>
            <AnimatedBorders right bottom />
          </div>

          <div className="relative lg:w-[45%] flex flex-col">
            <div
              className="relative p-6 on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
            >
              <p className="font-editorial m-0 text-base sm:text-lg leading-relaxed">
                {project.summary}
              </p>
              <AnimatedBorders bottom />
            </div>

            <div className="relative flex items-center justify-between px-6 py-4 font-tech text-sm uppercase">
              <span style={{ color: "var(--mid-color)" }}>CLIENT:</span>
              <span>{project.client}</span>
              <AnimatedBorders bottom />
            </div>

            <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-3 px-6 py-4 font-tech text-sm uppercase">
              <span style={{ color: "var(--mid-color)" }}>SERVICES:</span>
              <ul className="flex flex-wrap sm:justify-end gap-1.5 list-none m-0 p-0">
                {project.services.map((s) => (
                  <li key={s} className="service-tag">
                    {s}
                  </li>
                ))}
              </ul>
              <AnimatedBorders bottom />
            </div>
          </div>
        </section>

        {/* Full-Bleed Hero Visual */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9]">
          <ProjectArtwork project={project} variant="wide" />
          <AnimatedBorders bottom />
        </div>

        {/* Editorial Narrative Section (OddCommon 20.8% right whitespace) */}
        <section className="relative px-6 py-10 sm:px-12 lg:py-16 lg:pr-[20vw]">
          <h2
            className="font-editorial m-0 mb-6"
            style={{
              fontSize: "clamp(1.65rem, 2.5vw, 2.25rem)",
              fontWeight: 500,
              lineHeight: 1.22,
              letterSpacing: "-0.01em",
            }}
          >
            {project.leadStatement}
          </h2>
          <div className="flex flex-col gap-5">
            {project.narrative.map((para, i) => (
              <p
                key={i}
                className="font-editorial m-0 text-base sm:text-xl leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
          <AnimatedBorders bottom />
        </section>

        {/* Architecture Notes 2-Column Split */}
        <section
          aria-label="Architecture Notes"
          className="relative grid grid-cols-1 md:grid-cols-2"
        >
          {project.architectureNotes.map((note, i) => (
            <div key={note.title} className="relative p-6 sm:p-10">
              <h3 className="font-tech text-sm uppercase mb-4">{note.title}</h3>
              <p className="font-editorial m-0 text-base leading-relaxed">
                {note.body}
              </p>
              <AnimatedBorders bottom right={i === 0} />
            </div>
          ))}
        </section>

        {/* Deliverables Section (Inline Yellow Badge Heading + Giant Mono Codes) */}
        <section aria-label="Key Deliverables" className="relative">
          <div className="relative flex">
            <div
              className="relative inline-block px-6 py-4 sm:px-8 sm:py-5 on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
            >
              <h2
                className="font-editorial m-0"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.6rem)",
                  fontWeight: 300,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                Key Deliverables
              </h2>
              <AnimatedBorders right bottom />
            </div>
            <AnimatedBorders bottom />
          </div>

          <ul className="list-none m-0 p-0">
            {project.deliverables.map((item) => (
              <li
                key={item.code}
                className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 px-6 py-8 sm:px-10 sm:py-10"
              >
                <span
                  className="font-tech font-bold leading-none"
                  style={{ fontSize: "clamp(3rem, 6vw, 5.2rem)", letterSpacing: "-0.02em" }}
                >
                  {item.code}
                </span>
                <div className="max-w-[44ch]">
                  <h3 className="font-editorial text-xl sm:text-2xl font-medium m-0 mb-2">
                    {item.label}
                  </h3>
                  <p className="font-editorial m-0 text-base leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <AnimatedBorders bottom />
              </li>
            ))}
          </ul>
        </section>

        {/* Project Team Credits (Right-Aligned Yellow Badge + 2-Column Mono Grid) */}
        <section aria-label="Project Team" className="relative">
          <div className="relative flex justify-end">
            <div
              className="relative inline-block px-6 py-4 sm:px-8 sm:py-5 on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
            >
              <h2
                className="font-editorial m-0"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.6rem)",
                  fontWeight: 300,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                The Team
              </h2>
              <AnimatedBorders left bottom />
            </div>
            <AnimatedBorders bottom />
          </div>

          <ul className="list-none m-0 p-0 grid grid-cols-1 lg:grid-cols-2">
            {project.credits.map((credit, cIdx) => {
              const member = getMemberBySlug(credit.memberSlug);
              if (!member) return null;
              return (
                <li
                  key={`${credit.role}-${member.slug}`}
                  className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-5 font-tech text-sm uppercase"
                >
                  <span style={{ color: "var(--mid-color)" }}>{credit.role}</span>
                  <Link
                    href={`/commoners/${member.slug}`}
                    className="no-underline hover:underline underline-offset-4"
                    style={{ color: "var(--fg-color)" }}
                  >
                    {member.name}
                  </Link>
                  <AnimatedBorders bottom right={cIdx % 2 === 0} />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Next Project Teaser */}
        <Link
          href={`/work/${nextProject.slug}`}
          className="block no-underline"
          data-cursor="pointer"
        >
          <MarqueeHeader
            text={`Next Project / ${nextProject.title}`}
            srTitle={`Next Project: ${nextProject.title}`}
          />
          <div className="relative w-full aspect-[16/9] sm:aspect-[32/9]">
            <ProjectArtwork project={nextProject} variant="wide" />
          </div>
        </Link>
      </div>
    </div>
  );
}
