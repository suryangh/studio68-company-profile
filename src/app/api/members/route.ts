import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createMemberInDb, getMembersFromDb, type PortraitMotif } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getMembersFromDb();
  const server = getServerInfo();

  return NextResponse.json(
    {
      ...result,
      handledByServer: server.serverId,
    },
    {
      status: result.dbConnected ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login terlebih dahulu untuk menambah data anggota." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const nama = String(body?.nama || "").trim();
    const nim = String(body?.nim || "").trim();
    const peran = String(body?.peran || "Mahasiswa").trim();
    const spesialisasi = String(body?.spesialisasi || "Anggota Kelompok").trim();
    const bio = String(body?.bio || "").trim();
    const portraitMotif = (body?.portraitMotif || "o") as PortraitMotif;

    if (!nama || !nim) {
      return NextResponse.json(
        { error: "Nama dan NIM wajib diisi." },
        { status: 400 }
      );
    }

    const member = await createMemberInDb({
      nama,
      nim,
      peran,
      spesialisasi,
      bio,
      portraitMotif,
    });

    return NextResponse.json(
      { member, handledByServer: getServerInfo().serverId },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create member";
    const isDuplicate = message.includes("Duplicate entry");
    return NextResponse.json(
      {
        error: isDuplicate
          ? "NIM atau slug anggota tersebut sudah terdaftar di database."
          : `Gagal menyimpan anggota ke DB: ${message}`,
      },
      { status: isDuplicate ? 409 : 500 }
    );
  }
}
