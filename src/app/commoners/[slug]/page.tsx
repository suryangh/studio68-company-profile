import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  dbMemberToTeamMember,
  getMemberBySlugFromDb,
  getMembersFromDb,
} from "@/lib/db";
import { PROJECTS } from "@/data/projects";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { EditorialPortrait } from "@/components/EditorialPortrait";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { member } = await getMemberBySlugFromDb(slug);
  if (!member) return { title: "Member Not Found | Studio 68" };
  return {
    title: `${member.nama} (${member.peran}) | Studio 68`,
    description: `${member.nama}: ${member.peran} (NIM ${member.nim}) di Studio 68.`,
  };
}

export default async function CommonerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { member: dbMember, dbConnected } = await getMemberBySlugFromDb(slug);

  if (!dbConnected) {
    return (
      <div style={{ padding: "0 var(--side-padding)" }}>
        <div className="relative p-8 sm:p-12">
          <AnimatedBorders left right bottom />
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium m-0 mb-3">
            Database Server belum terhubung
          </h1>
          <p className="font-editorial text-base mb-6" style={{ color: "var(--mid-color)" }}>
            Halaman profil anggota mengambil data langsung dari MySQL. Pastikan MySQL aktif dan cek kembali konfigurasi <code>.env.local</code>.
          </p>
          <Link
            href="/commoners"
            className="font-tech inline-flex items-center justify-center min-h-[46px] px-6 text-xs uppercase no-underline border"
            style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
          >
            ← KEMBALI KE COMMONERS
          </Link>
        </div>
      </div>
    );
  }

  if (!dbMember) notFound();

  const member = dbMemberToTeamMember(dbMember);
  const { members: allMembers } = await getMembersFromDb();
  const currentIndex = allMembers.findIndex((m) => m.slug === dbMember.slug);
  const nextDbMember =
    allMembers.length > 1
      ? allMembers[(currentIndex + 1) % allMembers.length]
      : dbMember;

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
                <span>PERAN: {dbMember.peran}</span>
                <span>NIM {dbMember.nim}</span>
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
                  {dbMember.nama}
                </h1>
                <p
                  className="font-tech text-sm sm:text-base uppercase mb-8"
                  style={{ color: "var(--mid-color)" }}
                >
                  {dbMember.peran} / {dbMember.spesialisasi}
                </p>

                <p className="font-editorial text-lg sm:text-xl leading-relaxed mb-6 max-w-[46ch]">
                  {dbMember.bio}
                </p>

                {dbMember.pendekatan && (
                  <blockquote
                    className="m-0 pl-4 border-l-2 font-editorial text-base italic"
                    style={{ borderColor: "var(--fg-color)", color: "var(--mid-color)" }}
                  >
                    &ldquo;{dbMember.pendekatan}&rdquo;
                  </blockquote>
                )}

                {dbMember.fokus.length > 0 && (
                  <div className="mt-8">
                    <h2
                      className="font-tech text-xs uppercase mb-3"
                      style={{ color: "var(--mid-color)" }}
                    >
                      CORE DISCIPLINES
                    </h2>
                    <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
                      {dbMember.fokus.map((item) => (
                        <li key={item} className="service-tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <Link
              href="/commoners"
              className="relative flex items-center justify-between h-[56px] px-6 sm:px-10 font-tech text-sm uppercase no-underline"
              style={{ color: "var(--fg-color)" }}
            >
              <AnimatedBorders top />
              <span>← BACK TO ALL COMMONERS</span>
              <span>{String(allMembers.length).padStart(2, "0")} TOTAL</span>
            </Link>
          </div>
        </section>

        {/* Projects Contributed */}
        {memberProjects.length > 0 && (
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
        )}

        {/* Next Member Footer */}
        <Link
          href={`/commoners/${nextDbMember.slug}`}
          className="relative flex items-center justify-between px-6 sm:px-10 py-8 no-underline on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          data-cursor="pointer"
        >
          <div>
            <span className="font-tech block text-xs uppercase mb-1">NEXT COMMONER</span>
            <span className="font-editorial text-2xl sm:text-4xl font-normal">
              {nextDbMember.nama}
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
