"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface LoginFormProps {
  dbConnected: boolean;
  serverId: string;
}

export function LoginForm({ dbConnected, serverId }: LoginFormProps) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!identifier.trim() || !password) {
      setErrorMsg("Isi NIM/username dan password terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Login gagal. Periksa kembali kredensial kamu.");
        setSubmitting(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Gagal menghubungi server autentikasi.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-[460px] mx-auto">
      <div className="mb-8">
        <span
          className="font-tech block text-xs uppercase mb-2"
          style={{ color: "var(--mid-color)" }}
        >
          CREDENTIALS / {serverId}
        </span>
        <h2 className="font-editorial text-2xl sm:text-3xl font-medium m-0">
          Sign In
        </h2>
      </div>

      <div className="mb-5">
        <label
          htmlFor="login-identifier"
          className="font-tech block text-xs uppercase mb-2"
        >
          NIM ATAU USERNAME *
        </label>
        <input
          id="login-identifier"
          name="identifier"
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Contoh: 102022680009 atau tegar"
          required
          className="w-full min-h-[48px] px-3.5 py-2.5 text-base font-editorial border rounded-none bg-transparent"
          style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
        />
      </div>

      <div className="mb-6">
        <label
          htmlFor="login-password"
          className="font-tech block text-xs uppercase mb-2"
        >
          PASSWORD *
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Masukkan password akun"
          required
          className="w-full min-h-[48px] px-3.5 py-2.5 text-base font-editorial border rounded-none bg-transparent"
          style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 p-3.5 border font-tech text-xs"
          style={{
            borderColor: "var(--fg-color)",
            backgroundColor: "var(--accent-color)",
            color: "var(--black)",
          }}
        >
          LOGIN ERROR: {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="font-tech w-full min-h-[50px] px-6 text-sm uppercase border border-[#252424] on-yellow transition-opacity disabled:opacity-60"
        style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
      >
        {submitting ? "MEMVERIFIKASI KE MYSQL..." : "MASUK KE DASHBOARD"}
      </button>

      {!dbConnected && (
        <p className="font-tech text-xs mt-4 m-0" style={{ color: "var(--mid-color)" }}>
          CATATAN: Status DB saat ini offline. Pastikan MySQL berjalan dan <code>npm run db:init</code> sudah dijalankan.
        </p>
      )}

      <div className="mt-8 pt-6 border-t flex items-center justify-between font-tech text-xs uppercase" style={{ borderColor: "var(--border-color)" }}>
        <Link href="/" className="underline underline-offset-4" style={{ color: "var(--fg-color)" }}>
          ← KEMBALI KE HOME
        </Link>
        <Link href="/commoners" className="underline underline-offset-4" style={{ color: "var(--fg-color)" }}>
          LIHAT COMMONERS
        </Link>
      </div>
    </form>
  );
}
