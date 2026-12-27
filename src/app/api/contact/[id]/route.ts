import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { deleteContactMessageInDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan login untuk menghapus pesan contact." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const messageId = Number(id);
  if (!Number.isInteger(messageId) || messageId <= 0) {
    return NextResponse.json({ error: "ID pesan tidak valid." }, { status: 400 });
  }

  try {
    const deleted = await deleteContactMessageInDb(messageId);
    if (!deleted) {
      return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json({
      ok: true,
      handledByServer: getServerInfo().serverId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete message";
    return NextResponse.json(
      { error: `Gagal menghapus pesan: ${message}` },
      { status: 500 }
    );
  }
}
