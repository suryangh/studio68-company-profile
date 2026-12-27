import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createContactMessageInDb, getContactMessagesFromDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login untuk melihat daftar pesan contact." },
      { status: 401 }
    );
  }

  const result = await getContactMessagesFromDb();
  return NextResponse.json(
    {
      ...result,
      handledByServer: getServerInfo().serverId,
    },
    {
      status: result.dbConnected ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nama = String(body?.nama || "").trim();
    const email = String(body?.email || "").trim();
    const topik = String(body?.topik || "General Inquiry").trim();
    const pesan = String(body?.pesan || "").trim();

    if (!nama || !email || !pesan) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Format alamat email tidak valid." },
        { status: 400 }
      );
    }

    const server = getServerInfo();
    const saved = await createContactMessageInDb({
      nama,
      email,
      topik,
      pesan,
      handledByServer: server.serverId,
    });

    return NextResponse.json(
      {
        message: saved,
        handledByServer: server.serverId,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    return NextResponse.json(
      {
        error: `Gagal menyimpan pesan ke Database Server: ${message}`,
      },
      { status: 503 }
    );
  }
}
