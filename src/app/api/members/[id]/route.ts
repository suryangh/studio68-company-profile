import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { deleteMemberInDb, updateMemberInDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login terlebih dahulu untuk mengubah data anggota." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const memberId = Number(id);
  if (!Number.isInteger(memberId) || memberId <= 0) {
    return NextResponse.json({ error: "ID anggota tidak valid." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const nama = String(body?.nama || "").trim();
    const nim = String(body?.nim || "").trim();
    const peran = String(body?.peran || "Mahasiswa").trim();
    const spesialisasi = String(body?.spesialisasi || "").trim();
    const bio = String(body?.bio || "").trim();

    if (!nama || !nim) {
      return NextResponse.json(
        { error: "Nama dan NIM wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await updateMemberInDb(memberId, {
      nama,
      nim,
      peran,
      spesialisasi,
      bio,
    });

    if (!updated) {
      return NextResponse.json({ error: "Data anggota tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({
      member: updated,
      handledByServer: getServerInfo().serverId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update member";
    return NextResponse.json(
      { error: `Gagal memperbarui data anggota: ${message}` },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login terlebih dahulu untuk menghapus data anggota." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const memberId = Number(id);
  if (!Number.isInteger(memberId) || memberId <= 0) {
    return NextResponse.json({ error: "ID anggota tidak valid." }, { status: 400 });
  }

  try {
    const deleted = await deleteMemberInDb(memberId);
    if (!deleted) {
      return NextResponse.json({ error: "Data anggota tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json({
      ok: true,
      handledByServer: getServerInfo().serverId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete member";
    return NextResponse.json(
      { error: `Gagal menghapus anggota: ${message}` },
      { status: 500 }
    );
  }
}
