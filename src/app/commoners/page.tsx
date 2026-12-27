import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { dbMemberToTeamMember, getMembersFromDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { EditorialPortrait } from "@/components/EditorialPortrait";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Commoners | Studio 68",
  description:
    "Data anggota kelompok Studio 68 yang diambil langsung dari Database Server MySQL.",
};

export default async function CommonersPage() {
  const { members, dbConnected, error } = await getMembersFromDb();
  const teamMembers = members.map(dbMemberToTeamMember);
  const server = getServerInfo();

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right />

        <MarqueeHeader
          text="com·mon·er / live mysql team directory"
          srTitle="Commoners: Data Anggota Kelompok Studio 68"
        />

        {/* Live Database & Load Balancer Status Strip */}
        <section
          aria-label="Database and Server Status"
          className="relative grid grid-cols-1 md:grid-cols-3 font-tech text-xs uppercase"
        >
          <div className="relative px-5 py-4 flex items-center justify-between">
            <span style={{ color: "var(--mid-color)" }}>DATABASE SOURCE</span>
            <span>{dbConnected ? `MYSQL CONNECTED (${members.length})` : "MYSQL OFFLINE"}</span>
            <AnimatedBorders right bottom />
          </div>
          <div className="relative px-5 py-4 flex items-center justify-between">
            <span style={{ color: "var(--mid-color)" }}>ACTIVE INSTANCE</span>
            <span>{server.serverId}</span>
            <AnimatedBorders right bottom />
          </div>
          <div className="relative px-5 py-4 flex items-center justify-between">
            <span style={{ color: "var(--mid-color)" }}>KELOLA DATA</span>
            <Link
              href="/dashboard"
              className="underline underline-offset-4"
              style={{ color: "var(--fg-color)" }}
            >
              OPEN DASHBOARD
            </Link>
            <AnimatedBorders bottom />
          </div>
        </section>

        {/* Error State (R-27) */}
        {!dbConnected && (
          <section
            role="alert"
            aria-label="Database Connection Error"
            className="relative p-6 sm:p-10 on-yellow"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            <h2 className="font-tech text-sm uppercase m-0 mb-2">
              DATABASE CONNECTION ERROR (MYSQL)
            </h2>
            <p className="font-editorial text-base m-0 mb-3 max-w-[60ch]">
              Aplikasi tidak dapat mengambil data dari tabel <code>anggota_kelompok</code> di Database Server. Pastikan layanan MySQL/MariaDB aktif, Security Group port 3306 terbuka, dan variabel <code>DB_HOST</code> pada file <code>.env.local</code> sudah sesuai.
            </p>
            {error && (
              <p className="font-tech text-xs m-0 opacity-90">
                DETAIL: {error}
              </p>
            )}
            <AnimatedBorders bottom />
          </section>
        )}

        {/* Empty State (R-27) */}
        {dbConnected && members.length === 0 && (
          <section
            aria-label="Empty Roster"
            className="relative p-8 sm:p-12 text-center"
          >
            <h2 className="font-editorial text-2xl font-medium m-0 mb-2">
              Belum ada data anggota kelompok di database.
            </h2>
            <p className="font-editorial text-base m-0 mb-6" style={{ color: "var(--mid-color)" }}>
              Jalankan <code>npm run db:init</code> atau login ke Dashboard untuk menambahkan data anggota.
            </p>
            <Link
              href="/login"
              className="font-tech inline-flex items-center justify-center min-h-[46px] px-6 text-xs uppercase no-underline border border-[#252424] on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
            >
              LOGIN KE DASHBOARD
            </Link>
            <AnimatedBorders bottom />
          </section>
        )}

        {/* Live Tabular Data from MySQL: Nama | NIM | Peran */}
        {dbConnected && members.length > 0 && (
          <section aria-label="Tabel Data Anggota Kelompok dari Database" className="relative">
            <div
              className="relative px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 font-tech text-xs sm:text-sm uppercase on-yellow"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
            >
              <span>TABEL ANGGOTA KELOMPOK (LIVE MYSQL)</span>
              <span>TOTAL: {members.length} MAHASISWA</span>
              <AnimatedBorders bottom />
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr
                    className="font-tech text-xs uppercase border-b"
                    style={{ borderColor: "var(--border-color)", color: "var(--mid-color)" }}
                  >
                    <th scope="col" className="py-3.5 px-5 sm:px-8 font-medium">NO</th>
                    <th scope="col" className="py-3.5 px-5 sm:px-8 font-medium">NAMA</th>
                    <th scope="col" className="py-3.5 px-5 sm:px-8 font-medium">NIM</th>
                    <th scope="col" className="py-3.5 px-5 sm:px-8 font-medium">PERAN</th>
                    <th scope="col" className="py-3.5 px-5 sm:px-8 font-medium">PROFIL</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => (
                    <tr
                      key={member.id}
                      className="border-b transition-colors hover:bg-[var(--accent-color)] hover:text-[#252424]"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      <td className="py-4 px-5 sm:px-8 font-tech text-xs">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="py-4 px-5 sm:px-8 font-editorial text-base font-medium">
                        {member.nama}
                      </td>
                      <td className="py-4 px-5 sm:px-8 font-tech text-sm">
                        {member.nim}
                      </td>
                      <td className="py-4 px-5 sm:px-8 font-tech text-xs uppercase">
                        {member.peran}
                      </td>
                      <td className="py-4 px-5 sm:px-8 font-tech text-xs uppercase">
                        <Link
                          href={`/commoners/${member.slug}`}
                          className="underline underline-offset-4"
                          style={{ color: "inherit" }}
                        >
                          DETAIL
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <AnimatedBorders bottom />
          </section>
        )}

        {/* 2-Column Architectural Directory Grid */}
        {dbConnected && teamMembers.length > 0 && (
          <section
            aria-label="Studio 68 Team Members"
            className="relative grid grid-cols-1 lg:grid-cols-2"
          >
            {teamMembers.map((member) => (
              <Link
                key={member.slug}
                href={`/commoners/${member.slug}`}
                className="commoner-card min-h-[290px]"
                data-cursor="pointer"
              >
                <AnimatedBorders top bottom left right />

                <div className="relative z-[2] overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px]">
                  <div className="commoner-portrait-inner">
                    <EditorialPortrait member={member} />
                  </div>
                </div>

                <div className="commoner-bio-panel p-5 sm:p-7">
                  <AnimatedBorders left />
                  <div>
                    <span className="font-tech block text-xs uppercase opacity-75 mb-2">
                      NIM {member.nim} / {member.peran || "Mahasiswa"}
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
                      {member.spesialisasi || member.role}
                    </p>
                  </div>
                </div>
              </Link>
            ))}

            {/* Balancing Cell when member count is odd */}
            {teamMembers.length % 2 === 1 && (
              <div
                className="relative flex flex-col justify-between p-6 sm:p-8 min-h-[260px] on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                <AnimatedBorders top bottom left right />
                <span className="font-tech text-xs uppercase tracking-wider">
                  LIVE ROSTER / {String(teamMembers.length).padStart(2, "0")} RECORDS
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
                    Kelola data anggota langsung dari Member Dashboard.
                  </h2>
                </div>
                <Link
                  href="/dashboard"
                  className="font-tech inline-flex items-center justify-between pt-4 border-t border-[#252424] text-sm uppercase no-underline text-[#252424] hover:underline underline-offset-4"
                  data-cursor="pointer"
                >
                  <span>BUKA MEMBER DASHBOARD</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Bottom CTA Section */}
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
              INTEGRATED DATABASE ARCHITECTURE
            </span>
            <p className="font-editorial text-base max-w-[42ch] mt-4">
              Setiap perubahan data anggota dari Dashboard tersimpan di satu Database Server MySQL terpusat dan langsung sinkron di semua instance Web Server.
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
                Hubungi tim Studio 68 secara langsung.
              </h2>
            </div>

            <Link
              href="/contact"
              className="relative flex items-center justify-between h-[60px] no-underline"
              style={{ color: "var(--fg-color)" }}
              data-cursor="pointer"
            >
              <AnimatedBorders top />
              <span className="font-tech px-6 sm:px-10 text-sm uppercase">
                BUKA HALAMAN CONTACT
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
