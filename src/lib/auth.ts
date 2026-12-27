import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { RowDataPacket } from "mysql2/promise";
import { getPool } from "./db";
import { getServerInfo } from "./server-info";

export const SESSION_COOKIE_NAME = "studio68_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionUser {
  id: number;
  username: string;
  nim: string;
  nama: string;
  peran: string;
  sessionCreatedByServer: string;
}

export function hashPassword(password: string, salt?: string): string {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, actualSalt, 64).toString("hex");
  return `scrypt$${actualSalt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, hexHash] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hexHash, "hex");
  if (derived.length !== storedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, storedBuf);
}

export async function authenticateUser(
  identifier: string,
  password: string
): Promise<SessionUser | null> {
  const pool = getPool();
  const cleanId = identifier.trim();

  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT id, username, nim, nama, peran, password_hash
     FROM users
     WHERE LOWER(username) = LOWER(?) OR nim = ?
     LIMIT 1`,
    [cleanId, cleanId]
  );

  const row = rows[0];
  if (!row) return null;

  const valid = verifyPassword(password, String(row.password_hash));
  if (!valid) return null;

  return {
    id: Number(row.id),
    username: String(row.username),
    nim: String(row.nim),
    nama: String(row.nama),
    peran: String(row.peran || "Mahasiswa"),
    sessionCreatedByServer: getServerInfo().serverId,
  };
}

export async function createSession(userId: number): Promise<string> {
  const pool = getPool();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
  const serverId = getServerInfo().serverId;

  await pool.query(
    `INSERT INTO sessions (token, user_id, created_by_server, expires_at)
     VALUES (?, ?, ?, ?)`,
    [token, userId, serverId, expiresAt]
  );

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return token;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT u.id, u.username, u.nim, u.nama, u.peran, s.created_by_server
       FROM sessions s
       INNER JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > NOW()
       LIMIT 1`,
      [token]
    );

    const row = rows[0];
    if (!row) return null;

    return {
      id: Number(row.id),
      username: String(row.username),
      nim: String(row.nim),
      nama: String(row.nama),
      peran: String(row.peran || "Mahasiswa"),
      sessionCreatedByServer: String(row.created_by_server || "SERVER 1"),
    };
  } catch {
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    try {
      const pool = getPool();
      await pool.query("DELETE FROM sessions WHERE token = ?", [token]);
    } catch {
      // Ignore DB errors on logout so cookie is still cleared
    }
  }

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true",
    path: "/",
    maxAge: 0,
  });
}
