import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { checkDbHealth } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { LoginForm } from "@/components/LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login | Studio 68",
  description:
    "Login anggota kelompok Studio 68 untuk mengakses Dashboard dan mengelola data MySQL.",
};

export default async function LoginPage() {
  const existingUser = await getCurrentUser();
  if (existingUser) {
    redirect("/dashboard");
  }

  const server = getServerInfo();
  const dbHealth = await checkDbHealth();

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        <MarqueeHeader
          text="Member Portal / Studio 68 Authentication"
          srTitle="Login Anggota Kelompok Studio 68"
        />

        <section
          aria-label="Member Login"
          className="relative grid grid-cols-1 lg:grid-cols-2"
        >
          {/* Left Panel: Architectural Info & Live Cloud Status */}
          <div className="relative flex flex-col justify-between">
            <div>
              <div
                className="relative flex items-center justify-between px-6 sm:px-10 h-[56px] font-tech text-xs sm:text-sm uppercase on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                <span>PORTAL ANGGOTA KELOMPOK</span>
                <span>{server.serverId}</span>
                <AnimatedBorders bottom />
              </div>

              <div className="p-6 sm:p-10">
                <h1
                  className="font-editorial m-0 mb-4"
                  style={{
                    fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)",
                    fontWeight: 400,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Login ke Dashboard
                </h1>
                <p className="font-editorial text-base sm:text-lg leading-relaxed mb-8 max-w-[44ch]">
                  Masuk menggunakan NIM atau username anggota kelompok untuk mengelola data anggota di tabel MySQL serta membaca pesan masuk dari halaman Contact.
                </p>

                {/* Real Infrastructure Readout */}
                <dl className="m-0 border-t" style={{ borderColor: "var(--border-color)" }}>
                  <div
                    className="flex items-center justify-between py-3.5 border-b font-tech text-xs uppercase"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <dt style={{ color: "var(--mid-color)" }}>ACTIVE WEB INSTANCE</dt>
                    <dd className="m-0 font-medium">{server.serverId}</dd>
                  </div>
                  <div
                    className="flex items-center justify-between py-3.5 border-b font-tech text-xs uppercase"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <dt style={{ color: "var(--mid-color)" }}>DATABASE SERVER</dt>
                    <dd className="m-0 font-medium">
                      {dbHealth.connected ? "MYSQL CONNECTED" : "MYSQL OFFLINE"}
                    </dd>
                  </div>
                  <div
                    className="flex items-center justify-between py-3.5 border-b font-tech text-xs uppercase"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <dt style={{ color: "var(--mid-color)" }}>SESSION STORAGE</dt>
                    <dd className="m-0 font-medium">MYSQL (MULTI-INSTANCE SAFE)</dd>
                  </div>
                </dl>

                {!dbHealth.connected && (
                  <div
                    role="alert"
                    className="mt-6 p-4 border font-tech text-xs"
                    style={{
                      borderColor: "var(--fg-color)",
                      backgroundColor: "var(--accent-color)",
                      color: "var(--black)",
                    }}
                  >
                    DB SERVER OFFLINE: {dbHealth.error || "Tidak dapat terhubung ke MySQL."}
                  </div>
                )}
              </div>
            </div>

            <div className="relative px-6 sm:px-10 py-5 font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
              <AnimatedBorders top />
              <span>AKUN TERDAFTAR: NIM ANGGOTA ATAU USERNAME (tegar / kevin / surya / hafid / syahputra)</span>
            </div>
            <AnimatedBorders right />
          </div>

          {/* Right Panel: Login Form */}
          <div className="relative flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <LoginForm dbConnected={dbHealth.connected} serverId={server.serverId} />
          </div>
        </section>
      </div>
    </div>
  );
}
