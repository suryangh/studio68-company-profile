import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TEAM_MEMBERS, getMemberBySlug } from "@/data/team";
import { PROJECTS } from "@/data/projects";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { EditorialPortrait } from "@/components/EditorialPortrait";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) return { title: "Member Not Found | Studio 68" };
  return {
    title: `${member.name} (${member.role}) | Studio 68`,
    description: `${member.name}: ${member.role} (NIM ${member.nim}) at Studio 68.`,
  };
}

export default async function CommonerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) notFound();

  const currentIndex = TEAM_MEMBERS.findIndex((m) => m.slug === member.slug);
  const nextMember = TEAM_MEMBERS[(currentIndex + 1) % TEAM_MEMBERS.length];
  const memberProjects = PROJECTS.filter((p) =>
    p.credits.some((c) => c.memberSlug === member.slug)
  );

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        {/* Split Hero: Portrait + Bio */}
        <section className="relative grid grid-cols-1 lg:grid-cols-2">
          <AnimatedBorders bottom />

          <div className="relative aspect-[4/4.2] lg:aspect-auto lg:min-h-[540px]">
            <EditorialPortrait member={member} />
            <AnimatedBorders right />
          </div>

          <div className="relative flex flex-col justify-between">
            <div>
              <div
                className="relative flex items-center justify-between px-6 sm:px-10 h-[56px] font-tech text-xs sm:text-sm uppercase on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                <span>COMMONER PROFILE</span>
                <span>NIM {member.nim}</span>
                <AnimatedBorders bottom />
              </div>

              <div className="p-6 sm:p-10">
                <h1
                  className="font-editorial m-0 mb-3"
                  style={{
                    fontSize: "clamp(2.25rem, 4.5vw, 4rem)",
                    fontWeight: 400,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {member.name}
                </h1>
                <p className="font-tech text-sm sm:text-base uppercase mb-8" style={{ color: "var(--mid-color)" }}>
                  {member.role}
                </p>

                <p className="font-editorial text-lg sm:text-xl leading-relaxed mb-6 max-w-[46ch]">
                  {member.bio}
                </p>

                <blockquote
                  className="m-0 pl-4 border-l-2 font-editorial text-base italic"
                  style={{ borderColor: "var(--fg-color)", color: "var(--mid-color)" }}
                >
                  &ldquo;{member.approach}&rdquo;
                </blockquote>

                <div className="mt-8">
                  <h2 className="font-tech text-xs uppercase mb-3" style={{ color: "var(--mid-color)" }}>
                    CORE DISCIPLINES
                  </h2>
                  <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
                    {member.focus.map((item) => (
                      <li key={item} className="service-tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Link
              href="/commoners"
              className="relative flex items-center justify-between h-[56px] px-6 sm:px-10 font-tech text-sm uppercase no-underline"
              style={{ color: "var(--fg-color)" }}
            >
              <AnimatedBorders top />
              <span>← BACK TO ALL COMMONERS</span>
              <span>05 TOTAL</span>
            </Link>
          </div>
        </section>

        {/* Projects Contributed */}
        <section aria-label="Projects Contributed" className="relative">
          <div
            className="relative px-6 sm:px-10 py-4 font-tech text-sm uppercase"
            style={{ color: "var(--fg-color)" }}
          >
            <span>SELECTED CONTRIBUTIONS ({memberProjects.length})</span>
            <AnimatedBorders bottom />
          </div>

          <ul className="list-none m-0 p-0">
            {memberProjects.map((project) => (
              <li key={project.slug} className="relative">
                <Link
                  href={`/work/${project.slug}`}
                  className="float-row"
                  data-cursor="pointer"
                >
                  <span>{project.title}</span>
                  <span>{project.category}</span>
                </Link>
                <AnimatedBorders bottom />
              </li>
            ))}
          </ul>
        </section>

        {/* Next Member Footer */}
        <Link
          href={`/commoners/${nextMember.slug}`}
          className="relative flex items-center justify-between px-6 sm:px-10 py-8 no-underline on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          data-cursor="pointer"
        >
          <div>
            <span className="font-tech block text-xs uppercase mb-1">NEXT COMMONER</span>
            <span className="font-editorial text-2xl sm:text-4xl font-normal">
              {nextMember.name}
            </span>
          </div>
          <span className="font-tech text-lg uppercase" aria-hidden="true">
            VIEW ↗
          </span>
        </Link>
      </div>
    </div>
  );
}
