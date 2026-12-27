import { NextResponse } from "next/server";
import { authenticateUser, createSession } from "@/lib/auth";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body?.identifier || "").trim();
    const password = String(body?.password || "");

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Masukkan NIM atau username beserta password." },
        { status: 400 }
      );
    }

    const user = await authenticateUser(identifier, password);
    if (!user) {
      return NextResponse.json(
        { error: "NIM/username atau password tidak cocok." },
        { status: 401 }
      );
    }

    await createSession(user.id);
    const server = getServerInfo();

    return NextResponse.json({
      user,
      handledByServer: server.serverId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    const isConnError =
      message.includes("ECONNREFUSED") ||
      message.includes("ETIMEDOUT") ||
      message.includes("ENOTFOUND") ||
      message.includes("Access denied");

    return NextResponse.json(
      {
        error: isConnError
          ? `Tidak dapat terhubung ke Database Server (${message}). Pastikan MySQL berjalan dan .env sudah benar.`
          : `Gagal memproses login: ${message}`,
      },
      { status: isConnError ? 503 : 500 }
    );
  }
}
