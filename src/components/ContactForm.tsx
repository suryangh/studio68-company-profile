"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatedBorders } from "./AnimatedBorders";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Web Engineering");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [handledByServer, setHandledByServer] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Isi nama, alamat email, dan pesan proyek sebelum mengirim.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Masukkan alamat email yang valid (contoh: nama@email.com).");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: name.trim(),
          email: email.trim(),
          topik: topic,
          pesan: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Gagal menyimpan pesan ke database.");
        return;
      }

      setHandledByServer(data?.handledByServer || "SERVER");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Koneksi jaringan gagal saat menghubungi server.");
    }
  };

  if (status === "success") {
    return (
      <div className="relative p-6 sm:p-10" role="status" aria-live="polite">
        <span
          className="font-tech inline-block px-3 py-1 text-xs uppercase mb-4 on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
        >
          SAVED TO MYSQL ({handledByServer})
        </span>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium m-0 mb-3">
          Terima kasih, {name}. Pesan untuk {topic} sudah tersimpan di Database Server.
        </h3>
        <p className="font-editorial text-base leading-relaxed mb-6 max-w-[52ch]">
          Pesan kamu diterima oleh instance <strong>{handledByServer}</strong> dan langsung tersimpan ke tabel <code>contact_messages</code> sehingga dapat dilihat oleh anggota kelompok di Dashboard.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="font-tech inline-flex items-center justify-center min-h-[46px] px-5 text-sm uppercase no-underline on-yellow border border-[#252424]"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            LIHAT DI DASHBOARD
          </Link>
          <button
            type="button"
            onClick={() => {
              setName("");
              setEmail("");
              setMessage("");
              setStatus("idle");
            }}
            className="font-tech inline-flex items-center justify-center min-h-[46px] px-5 text-sm uppercase border"
            style={{
              borderColor: "var(--fg-color)",
              color: "var(--fg-color)",
              backgroundColor: "transparent",
            }}
          >
            KIRIM PESAN LAIN
          </button>
        </div>
        <AnimatedBorders bottom />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative p-6 sm:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="contact-name" className="font-tech block text-xs uppercase mb-2">
            YOUR NAME *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Lengkap"
            required
            className="w-full min-h-[46px] px-3.5 py-2.5 text-base font-editorial border rounded-none bg-transparent"
            style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="font-tech block text-xs uppercase mb-2">
            EMAIL ADDRESS *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            required
            className="w-full min-h-[46px] px-3.5 py-2.5 text-base font-editorial border rounded-none bg-transparent"
            style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
          />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="contact-topic" className="font-tech block text-xs uppercase mb-2">
          PROJECT FOCUS
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full min-h-[46px] px-3.5 py-2.5 text-base font-editorial border rounded-none"
          style={{
            borderColor: "var(--fg-color)",
            color: "var(--fg-color)",
            backgroundColor: "var(--bg-color)",
          }}
        >
          <option value="Web Engineering">Web Engineering &amp; Next.js</option>
          <option value="DevSecMLOps Infrastructure">DevSecMLOps &amp; CI/CD Pipelines</option>
          <option value="Design Systems">Design Systems &amp; UI Architecture</option>
          <option value="General Inquiry">General Collaboration</option>
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="contact-message" className="font-tech block text-xs uppercase mb-2">
          PROJECT BRIEF *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis pesan atau pertanyaan untuk tim Studio 68..."
          required
          className="w-full p-3.5 text-base font-editorial border rounded-none bg-transparent resize-y"
          style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mb-5 p-3.5 border font-tech text-xs uppercase"
          style={{
            borderColor: "var(--fg-color)",
            backgroundColor: "var(--accent-color)",
            color: "var(--black)",
          }}
        >
          ERROR: {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="font-tech inline-flex items-center justify-center min-h-[48px] px-7 text-sm uppercase border border-[#252424] on-yellow transition-opacity disabled:opacity-60"
        style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
      >
        {status === "submitting" ? "SAVING TO DATABASE..." : "SUBMIT TO DATABASE"}
      </button>

      <AnimatedBorders bottom />
    </form>
  );
}
