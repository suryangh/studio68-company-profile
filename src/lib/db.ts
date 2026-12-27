import mysql, { type Pool, type RowDataPacket, type ResultSetHeader } from "mysql2/promise";
import type { TeamMember } from "@/data/team";

export type PortraitMotif = "o" | "d-right" | "d-left" | "bars" | "cross";

export interface DbMember {
  id: number;
  slug: string;
  nama: string;
  nim: string;
  peran: string;
  spesialisasi: string;
  initials: string;
  bio: string;
  pendekatan: string;
  fokus: string[];
  portraitMotif: PortraitMotif;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessageRow {
  id: number;
  nama: string;
  email: string;
  topik: string;
  pesan: string;
  handledByServer: string;
  createdAt: string;
}

export interface MembersQueryResult {
  members: DbMember[];
  dbConnected: boolean;
  error: string | null;
}

const MOTIF_STYLES: Record<
  PortraitMotif,
  { base: string; accent: string; gridLines: number }
> = {
  o: { base: "#1e1e1e", accent: "#d6d6d6", gridLines: 6 },
  "d-right": { base: "#2c2b2b", accent: "#e2e2e2", gridLines: 5 },
  "d-left": { base: "#171717", accent: "#cfcfcf", gridLines: 4 },
  bars: { base: "#242424", accent: "#dcdcdc", gridLines: 7 },
  cross: { base: "#202020", accent: "#d4d4d4", gridLines: 5 },
};

const VALID_MOTIFS: PortraitMotif[] = ["o", "d-right", "d-left", "bars", "cross"];

const globalForDb = globalThis as unknown as {
  __studio68Pool?: Pool;
};

export function getPool(): Pool {
  if (!globalForDb.__studio68Pool) {
    globalForDb.__studio68Pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "studio68_db",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 4000,
    });
  }
  return globalForDb.__studio68Pool;
}

function parseFokus(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item)).filter(Boolean);
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item)).filter(Boolean);
      }
    } catch {
      return raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function normalizeMotif(raw: unknown): PortraitMotif {
  const val = String(raw || "o") as PortraitMotif;
  return VALID_MOTIFS.includes(val) ? val : "o";
}

function mapMemberRow(row: RowDataPacket): DbMember {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    nama: String(row.nama),
    nim: String(row.nim),
    peran: String(row.peran || "Mahasiswa"),
    spesialisasi: String(row.spesialisasi || "Anggota Kelompok"),
    initials: String(row.initials || "S68"),
    bio: String(row.bio || ""),
    pendekatan: String(row.pendekatan || ""),
    fokus: parseFokus(row.fokus_json),
    portraitMotif: normalizeMotif(row.portrait_motif),
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : "",
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : "",
  };
}

export function dbMemberToTeamMember(member: DbMember): TeamMember {
  const style = MOTIF_STYLES[member.portraitMotif] || MOTIF_STYLES.o;
  const firstName = member.nama.split(/\s+/)[0] || member.nama;

  return {
    slug: member.slug,
    name: member.nama,
    firstName,
    nim: member.nim,
    role: `${member.peran} / ${member.spesialisasi}`,
    peran: member.peran,
    spesialisasi: member.spesialisasi,
    initials: member.initials,
    focus: member.fokus,
    bio: member.bio,
    approach: member.pendekatan,
    portraitTone: {
      base: style.base,
      accent: style.accent,
      gridLines: style.gridLines,
      motif: member.portraitMotif,
    },
  };
}

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "S68";
  return parts
    .slice(0, 3)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export async function checkDbHealth(): Promise<{
  connected: boolean;
  error: string | null;
}> {
  try {
    const pool = getPool();
    await pool.query("SELECT 1");
    return { connected: true, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database connection failed";
    return { connected: false, error: message };
  }
}

export async function getMembersFromDb(): Promise<MembersQueryResult> {
  try {
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif, created_at, updated_at FROM anggota_kelompok ORDER BY id ASC"
    );
    return {
      members: rows.map(mapMemberRow),
      dbConnected: true,
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to query anggota_kelompok";
    return {
      members: [],
      dbConnected: false,
      error: message,
    };
  }
}

export async function getMemberBySlugFromDb(slug: string): Promise<{
  member: DbMember | null;
  dbConnected: boolean;
  error: string | null;
}> {
  try {
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif, created_at, updated_at FROM anggota_kelompok WHERE slug = ? LIMIT 1",
      [slug]
    );
    return {
      member: rows[0] ? mapMemberRow(rows[0]) : null,
      dbConnected: true,
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to query member";
    return {
      member: null,
      dbConnected: false,
      error: message,
    };
  }
}

export interface CreateMemberInput {
  nama: string;
  nim: string;
  peran: string;
  spesialisasi?: string;
  bio?: string;
  pendekatan?: string;
  fokus?: string[];
  portraitMotif?: PortraitMotif;
}

export async function createMemberInDb(input: CreateMemberInput): Promise<DbMember> {
  const pool = getPool();
  const baseSlug = slugifyName(input.nama) || `member-${Date.now()}`;
  const slug = `${baseSlug}-${input.nim.slice(-4)}`;
  const initials = deriveInitials(input.nama);
  const peran = input.peran.trim() || "Mahasiswa";
  const spesialisasi = input.spesialisasi?.trim() || "Anggota Kelompok";
  const bio =
    input.bio?.trim() ||
    `${input.nama} (${peran}, NIM ${input.nim}) di tim Studio 68.`;
  const pendekatan =
    input.pendekatan?.trim() ||
    "Kolaborasi langsung dalam membangun infrastruktur cloud dan aplikasi web.";
  const fokus =
    input.fokus && input.fokus.length > 0 ? input.fokus : ["Komputasi Awan", "Web Engineering"];
  const motif = normalizeMotif(input.portraitMotif);

  const [result] = await pool.query<ResultSetHeader>(
    `INSERT INTO anggota_kelompok
      (slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      slug,
      input.nama.trim(),
      input.nim.trim(),
      peran,
      spesialisasi,
      initials,
      bio,
      pendekatan,
      JSON.stringify(fokus),
      motif,
    ]
  );

  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT id, slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif, created_at, updated_at FROM anggota_kelompok WHERE id = ? LIMIT 1",
    [result.insertId]
  );

  return mapMemberRow(rows[0]);
}

export interface UpdateMemberInput {
  nama: string;
  nim: string;
  peran: string;
  spesialisasi?: string;
  bio?: string;
}

export async function updateMemberInDb(
  id: number,
  input: UpdateMemberInput
): Promise<DbMember | null> {
  const pool = getPool();
  const initials = deriveInitials(input.nama);

  const [res] = await pool.query<ResultSetHeader>(
    `UPDATE anggota_kelompok
     SET nama = ?, nim = ?, peran = ?, spesialisasi = ?, initials = ?, bio = COALESCE(NULLIF(?, ''), bio)
     WHERE id = ?`,
    [
      input.nama.trim(),
      input.nim.trim(),
      input.peran.trim() || "Mahasiswa",
      input.spesialisasi?.trim() || "Anggota Kelompok",
      initials,
      input.bio?.trim() || "",
      id,
    ]
  );

  if (res.affectedRows === 0) return null;

  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT id, slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif, created_at, updated_at FROM anggota_kelompok WHERE id = ? LIMIT 1",
    [id]
  );

  return rows[0] ? mapMemberRow(rows[0]) : null;
}

export async function deleteMemberInDb(id: number): Promise<boolean> {
  const pool = getPool();
  const [res] = await pool.query<ResultSetHeader>(
    "DELETE FROM anggota_kelompok WHERE id = ?",
    [id]
  );
  return res.affectedRows > 0;
}

export async function getContactMessagesFromDb(): Promise<{
  messages: ContactMessageRow[];
  dbConnected: boolean;
  error: string | null;
}> {
  try {
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, nama, email, topik, pesan, handled_by_server, created_at FROM contact_messages ORDER BY id DESC LIMIT 100"
    );
    return {
      messages: rows.map((row) => ({
        id: Number(row.id),
        nama: String(row.nama),
        email: String(row.email),
        topik: String(row.topik),
        pesan: String(row.pesan),
        handledByServer: String(row.handled_by_server || "SERVER 1"),
        createdAt: row.created_at ? new Date(row.created_at).toISOString() : "",
      })),
      dbConnected: true,
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to query contact_messages";
    return {
      messages: [],
      dbConnected: false,
      error: message,
    };
  }
}

export async function createContactMessageInDb(input: {
  nama: string;
  email: string;
  topik: string;
  pesan: string;
  handledByServer: string;
}): Promise<ContactMessageRow> {
  const pool = getPool();
  const [result] = await pool.query<ResultSetHeader>(
    `INSERT INTO contact_messages (nama, email, topik, pesan, handled_by_server)
     VALUES (?, ?, ?, ?, ?)`,
    [
      input.nama.trim(),
      input.email.trim(),
      input.topik.trim(),
      input.pesan.trim(),
      input.handledByServer,
    ]
  );

  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT id, nama, email, topik, pesan, handled_by_server, created_at FROM contact_messages WHERE id = ? LIMIT 1",
    [result.insertId]
  );

  const row = rows[0];
  return {
    id: Number(row.id),
    nama: String(row.nama),
    email: String(row.email),
    topik: String(row.topik),
    pesan: String(row.pesan),
    handledByServer: String(row.handled_by_server),
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : "",
  };
}

export async function deleteContactMessageInDb(id: number): Promise<boolean> {
  const pool = getPool();
  const [res] = await pool.query<ResultSetHeader>(
    "DELETE FROM contact_messages WHERE id = ?",
    [id]
  );
  return res.affectedRows > 0;
}
