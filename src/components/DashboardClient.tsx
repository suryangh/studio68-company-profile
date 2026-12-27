"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SessionUser } from "@/lib/auth";
import type { ContactMessageRow, DbMember } from "@/lib/db";
import type { ServerInfo } from "@/lib/server-info";
import { AnimatedBorders } from "./AnimatedBorders";

interface DashboardClientProps {
  user: SessionUser;
  initialServer: ServerInfo;
  initialMembers: DbMember[];
  initialMessages: ContactMessageRow[];
  initialDbConnected: boolean;
  initialDbError: string | null;
}

type ActiveTab = "members" | "messages";

export function DashboardClient({
  user,
  initialServer,
  initialMembers,
  initialMessages,
  initialDbConnected,
  initialDbError,
}: DashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("members");
  const [members, setMembers] = useState<DbMember[]>(initialMembers);
  const [messages, setMessages] = useState<ContactMessageRow[]>(initialMessages);
  const [activeServerId, setActiveServerId] = useState(initialServer.serverId);
  const [dbConnected, setDbConnected] = useState(initialDbConnected);
  const [dbError, setDbError] = useState<string | null>(initialDbError);

  // Member form state (create or edit)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [peran, setPeran] = useState("Mahasiswa");
  const [spesialisasi, setSpesialisasi] = useState("");
  const [bio, setBio] = useState("");

  // Feedback & loading states (R-27)
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [statusNotice, setStatusNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setNama("");
    setNim("");
    setPeran("Mahasiswa");
    setSpesialisasi("");
    setBio("");
  };

  const startEdit = (member: DbMember) => {
    setEditingId(member.id);
    setNama(member.nama);
    setNim(member.nim);
    setPeran(member.peran);
    setSpesialisasi(member.spesialisasi);
    setBio(member.bio);
    setStatusNotice("");
    setErrorNotice("");
  };

  const handleRefreshHealth = async () => {
    setRefreshing(true);
    setErrorNotice("");
    try {
      const [healthRes, membersRes, msgRes] = await Promise.all([
        fetch("/api/health", { cache: "no-store" }),
        fetch("/api/members", { cache: "no-store" }),
        fetch("/api/contact", { cache: "no-store" }),
      ]);

      const healthData = await healthRes.json();
      setActiveServerId(healthData.serverId || activeServerId);
      setDbConnected(Boolean(healthData.dbConnected));
      setDbError(healthData.dbError || null);

      if (membersRes.ok) {
        const mData = await membersRes.json();
        setMembers(mData.members || []);
      }
      if (msgRes.ok) {
        const cData = await msgRes.json();
        setMessages(cData.messages || []);
      }

      setStatusNotice(`Data disinkronkan ulang melalui ${healthData.serverId || activeServerId}.`);
    } catch {
      setErrorNotice("Gagal memeriksa status server dan database.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNotice("");
    setErrorNotice("");

    if (!nama.trim() || !nim.trim()) {
      setErrorNotice("Nama dan NIM wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const url = editingId ? `/api/members/${editingId}` : "/api/members";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: nama.trim(),
          nim: nim.trim(),
          peran: peran.trim() || "Mahasiswa",
          spesialisasi: spesialisasi.trim() || "Anggota Kelompok",
          bio: bio.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorNotice(data?.error || "Gagal menyimpan data anggota.");
        setSaving(false);
        return;
      }

      if (data.handledByServer) {
        setActiveServerId(data.handledByServer);
      }

      if (editingId) {
        setMembers((prev) =>
          prev.map((m) => (m.id === editingId ? data.member : m))
        );
        setStatusNotice(
          `Data "${data.member.nama}" berhasil diperbarui melalui ${data.handledByServer || activeServerId}.`
        );
      } else {
        setMembers((prev) => [...prev, data.member]);
        setStatusNotice(
          `Anggota "${data.member.nama}" berhasil ditambahkan melalui ${data.handledByServer || activeServerId}.`
        );
      }

      resetForm();
    } catch {
      setErrorNotice("Koneksi gagal saat menyimpan ke database.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async (member: DbMember) => {
    setStatusNotice("");
    setErrorNotice("");

    try {
      const res = await fetch(`/api/members/${member.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorNotice(data?.error || "Gagal menghapus anggota.");
        return;
      }

      if (data.handledByServer) setActiveServerId(data.handledByServer);
      setMembers((prev) => prev.filter((m) => m.id !== member.id));
      if (editingId === member.id) resetForm();
      setStatusNotice(
        `Anggota "${member.nama}" dihapus melalui ${data.handledByServer || activeServerId}.`
      );
    } catch {
      setErrorNotice("Koneksi gagal saat menghapus anggota.");
    }
  };

  const handleDeleteMessage = async (msg: ContactMessageRow) => {
    setStatusNotice("");
    setErrorNotice("");

    try {
      const res = await fetch(`/api/contact/${msg.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorNotice(data?.error || "Gagal menghapus pesan.");
        return;
      }

      if (data.handledByServer) setActiveServerId(data.handledByServer);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      setStatusNotice(`Pesan #${msg.id} dihapus melalui ${data.handledByServer || activeServerId}.`);
    } catch {
      setErrorNotice("Koneksi gagal saat menghapus pesan.");
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
      setErrorNotice("Gagal logout. Coba muat ulang halaman.");
    }
  };

  return (
    <div>
      {/* Top Identity & Cloud Telemetry Strip */}
      <section
        aria-label="Session and Instance Overview"
        className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      >
        <div className="relative p-5 sm:p-6">
          <span className="font-tech block text-xs uppercase mb-1.5" style={{ color: "var(--mid-color)" }}>
            LOGGED IN MEMBER
          </span>
          <p className="font-editorial text-lg font-medium m-0">{user.nama}</p>
          <span className="font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
            NIM {user.nim} / {user.peran}
          </span>
          <AnimatedBorders right bottom />
        </div>

        <div
          className="relative p-5 sm:p-6 on-yellow"
          style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
        >
          <span className="font-tech block text-xs uppercase mb-1.5">
            ACTIVE WEB INSTANCE (LB)
          </span>
          <p className="font-editorial text-2xl font-medium m-0">{activeServerId}</p>
          <span className="font-tech text-xs uppercase">
            SESSION LOGIN VIA: {user.sessionCreatedByServer}
          </span>
          <AnimatedBorders right bottom />
        </div>

        <div className="relative p-5 sm:p-6">
          <span className="font-tech block text-xs uppercase mb-1.5" style={{ color: "var(--mid-color)" }}>
            MYSQL DATABASE STATUS
          </span>
          <p className="font-editorial text-lg font-medium m-0">
            {dbConnected ? "CONNECTED" : "OFFLINE"}
          </p>
          <span className="font-tech text-xs uppercase" style={{ color: "var(--mid-color)" }}>
            {members.length} ANGGOTA / {messages.length} PESAN
          </span>
          <AnimatedBorders right bottom />
        </div>

        <div className="relative p-5 sm:p-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefreshHealth}
            disabled={refreshing}
            className="font-tech flex-1 min-h-[44px] px-3 text-xs uppercase border transition-colors hover:bg-[var(--accent-color)] hover:text-[#252424] disabled:opacity-60"
            style={{
              borderColor: "var(--fg-color)",
              color: "var(--fg-color)",
              backgroundColor: "transparent",
            }}
          >
            {refreshing ? "SYNCING..." : "SYNC / TEST LB"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="font-tech min-h-[44px] px-4 text-xs uppercase border border-[#252424] on-yellow disabled:opacity-60"
            style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
          >
            {loggingOut ? "..." : "LOGOUT"}
          </button>
          <AnimatedBorders bottom />
        </div>
      </section>

      {/* Live Status / Error Feedback */}
      {(statusNotice || errorNotice || !dbConnected) && (
        <div className="relative px-5 sm:px-8 py-4 border-b" style={{ borderColor: "var(--border-color)" }}>
          {statusNotice && (
            <p role="status" aria-live="polite" className="font-tech text-xs uppercase m-0">
              STATUS: {statusNotice}
            </p>
          )}
          {errorNotice && (
            <p
              role="alert"
              className="font-tech text-xs uppercase m-0 mt-1 p-2.5 border on-yellow"
              style={{
                borderColor: "var(--black)",
                backgroundColor: "var(--accent-color)",
                color: "var(--black)",
              }}
            >
              ERROR: {errorNotice}
            </p>
          )}
          {!dbConnected && dbError && (
            <p className="font-tech text-xs m-0 mt-1" style={{ color: "var(--mid-color)" }}>
              DB DETAIL: {dbError}
            </p>
          )}
        </div>
      )}

      {/* Section Tabs */}
      <div
        role="tablist"
        aria-label="Dashboard Data Sections"
        className="relative flex flex-wrap"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "members"}
          onClick={() => setActiveTab("members")}
          className="font-tech flex-1 min-w-[200px] min-h-[54px] px-6 text-xs sm:text-sm uppercase border-0 transition-colors"
          style={{
            backgroundColor: activeTab === "members" ? "var(--fg-color)" : "transparent",
            color: activeTab === "members" ? "var(--bg-color)" : "var(--fg-color)",
          }}
        >
          01 / DATA ANGGOTA KELOMPOK ({members.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "messages"}
          onClick={() => setActiveTab("messages")}
          className="font-tech flex-1 min-w-[200px] min-h-[54px] px-6 text-xs sm:text-sm uppercase border-0 border-l transition-colors"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: activeTab === "messages" ? "var(--fg-color)" : "transparent",
            color: activeTab === "messages" ? "var(--bg-color)" : "var(--fg-color)",
          }}
        >
          02 / PESAN CONTACT ({messages.length})
        </button>
        <AnimatedBorders bottom />
      </div>

      {/* TAB 1: ANGGOTA KELOMPOK CRUD */}
      {activeTab === "members" && (
        <section
          role="tabpanel"
          aria-label="Kelola Data Anggota Kelompok"
          className="relative grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left 7 cols: Live MySQL Table */}
          <div className="relative lg:col-span-7">
            <div className="px-5 sm:px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: "var(--border-color)" }}>
              <h2 className="font-tech text-xs sm:text-sm uppercase m-0">
                TABEL MYSQL: anggota_kelompok
              </h2>
              <Link
                href="/commoners"
                className="font-tech text-xs uppercase underline underline-offset-4"
                style={{ color: "var(--fg-color)" }}
              >
                LIHAT HALAMAN PUBLIK ↗
              </Link>
            </div>

            {members.length === 0 ? (
              <div className="p-8 text-center">
                <p className="font-editorial text-lg m-0 mb-2">
                  Belum ada data anggota di database.
                </p>
                <p className="font-editorial text-sm m-0" style={{ color: "var(--mid-color)" }}>
                  Tambahkan anggota baru menggunakan form di samping.
                </p>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr
                      className="font-tech text-xs uppercase border-b"
                      style={{ borderColor: "var(--border-color)", color: "var(--mid-color)" }}
                    >
                      <th scope="col" className="py-3 px-4 sm:px-6 font-medium">NAMA</th>
                      <th scope="col" className="py-3 px-4 font-medium">NIM</th>
                      <th scope="col" className="py-3 px-4 font-medium">PERAN</th>
                      <th scope="col" className="py-3 px-4 sm:px-6 font-medium text-right">AKSI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <tr
                        key={member.id}
                        className="border-b"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        <td className="py-3.5 px-4 sm:px-6">
                          <div className="font-editorial text-sm sm:text-base font-medium">
                            {member.nama}
                          </div>
                          <div className="font-tech text-[11px]" style={{ color: "var(--mid-color)" }}>
                            {member.spesialisasi}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-tech text-xs sm:text-sm whitespace-nowrap">
                          {member.nim}
                        </td>
                        <td className="py-3.5 px-4 font-tech text-xs uppercase whitespace-nowrap">
                          {member.peran}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
                          <div className="inline-flex gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(member)}
                              className="font-tech min-h-[36px] px-3 text-xs uppercase border"
                              style={{
                                borderColor: "var(--fg-color)",
                                color: "var(--fg-color)",
                                backgroundColor: "transparent",
                              }}
                            >
                              EDIT
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMember(member)}
                              className="font-tech min-h-[36px] px-3 text-xs uppercase border"
                              style={{
                                borderColor: "var(--border-color)",
                                color: "var(--fg-color)",
                                backgroundColor: "transparent",
                              }}
                            >
                              HAPUS
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <AnimatedBorders right bottom />
          </div>

          {/* Right 5 cols: Create / Edit Member Form */}
          <div className="relative lg:col-span-5 p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-editorial text-xl sm:text-2xl font-medium m-0">
                {editingId ? "Edit Anggota Kelompok" : "Tambah Anggota Baru"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="font-tech text-xs uppercase underline bg-transparent border-0 p-1"
                  style={{ color: "var(--fg-color)" }}
                >
                  BATAL EDIT
                </button>
              )}
            </div>

            <form onSubmit={handleSaveMember} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="member-nama" className="font-tech block text-xs uppercase mb-1.5">
                  NAMA LENGKAP *
                </label>
                <input
                  id="member-nama"
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Tegar Fadillah"
                  required
                  className="w-full min-h-[44px] px-3 py-2 text-sm font-editorial border rounded-none bg-transparent"
                  style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="member-nim" className="font-tech block text-xs uppercase mb-1.5">
                    NIM *
                  </label>
                  <input
                    id="member-nim"
                    type="text"
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                    placeholder="102022680009"
                    required
                    className="w-full min-h-[44px] px-3 py-2 text-sm font-tech border rounded-none bg-transparent"
                    style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
                  />
                </div>

                <div>
                  <label htmlFor="member-peran" className="font-tech block text-xs uppercase mb-1.5">
                    PERAN *
                  </label>
                  <input
                    id="member-peran"
                    type="text"
                    value={peran}
                    onChange={(e) => setPeran(e.target.value)}
                    placeholder="Mahasiswa"
                    required
                    className="w-full min-h-[44px] px-3 py-2 text-sm font-editorial border rounded-none bg-transparent"
                    style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="member-spesialisasi" className="font-tech block text-xs uppercase mb-1.5">
                  SPESIALISASI / FOKUS TIM
                </label>
                <input
                  id="member-spesialisasi"
                  type="text"
                  value={spesialisasi}
                  onChange={(e) => setSpesialisasi(e.target.value)}
                  placeholder="Contoh: Cloud & DevSecMLOps"
                  className="w-full min-h-[44px] px-3 py-2 text-sm font-editorial border rounded-none bg-transparent"
                  style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
                />
              </div>

              <div>
                <label htmlFor="member-bio" className="font-tech block text-xs uppercase mb-1.5">
                  BIO SINGKAT
                </label>
                <textarea
                  id="member-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Deskripsi singkat kontribusi anggota..."
                  className="w-full p-3 text-sm font-editorial border rounded-none bg-transparent resize-y"
                  style={{ borderColor: "var(--fg-color)", color: "var(--fg-color)" }}
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="font-tech mt-2 min-h-[48px] px-5 text-xs sm:text-sm uppercase border border-[#252424] on-yellow disabled:opacity-60"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                {saving
                  ? "MENYIMPAN KE MYSQL..."
                  : editingId
                    ? "SIMPAN PERUBAHAN"
                    : "TAMBAH KE DATABASE"}
              </button>
            </form>
            <AnimatedBorders bottom />
          </div>
        </section>
      )}

      {/* TAB 2: PESAN CONTACT */}
      {activeTab === "messages" && (
        <section
          role="tabpanel"
          aria-label="Daftar Pesan Masuk dari Contact"
          className="relative"
        >
          <div className="px-5 sm:px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: "var(--border-color)" }}>
            <h2 className="font-tech text-xs sm:text-sm uppercase m-0">
              TABEL MYSQL: contact_messages
            </h2>
            <Link
              href="/contact"
              className="font-tech text-xs uppercase underline underline-offset-4"
              style={{ color: "var(--fg-color)" }}
            >
              BUKA FORM CONTACT ↗
            </Link>
          </div>

          {messages.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-editorial text-lg m-0 mb-2">
                Belum ada pesan masuk di database.
              </p>
              <p className="font-editorial text-sm m-0 mb-5" style={{ color: "var(--mid-color)" }}>
                Coba kirim pesan dari halaman Contact untuk menguji penyimpanan lintas Web Server ke MySQL.
              </p>
              <Link
                href="/contact"
                className="font-tech inline-flex items-center justify-center min-h-[44px] px-5 text-xs uppercase no-underline border border-[#252424] on-yellow"
                style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              >
                TES FORM CONTACT
              </Link>
            </div>
          ) : (
            <ul className="list-none m-0 p-0">
              {messages.map((msg) => (
                <li
                  key={msg.id}
                  className="relative p-5 sm:p-8 flex flex-col md:flex-row md:items-start justify-between gap-4 border-b"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-tech text-xs uppercase mb-2">
                      <span
                        className="px-2 py-0.5 border border-[#252424] on-yellow"
                        style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
                      >
                        {msg.handledByServer}
                      </span>
                      <span>{msg.topik}</span>
                      <span style={{ color: "var(--mid-color)" }}>/ {msg.email}</span>
                    </div>
                    <h3 className="font-editorial text-lg font-medium m-0 mb-1">
                      {msg.nama}
                    </h3>
                    <p className="font-editorial text-base m-0 leading-relaxed max-w-[65ch]">
                      {msg.pesan}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg)}
                    className="font-tech min-h-[40px] px-4 text-xs uppercase border self-start"
                    style={{
                      borderColor: "var(--fg-color)",
                      color: "var(--fg-color)",
                      backgroundColor: "transparent",
                    }}
                  >
                    HAPUS PESAN
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
