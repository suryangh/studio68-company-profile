import { NextResponse } from "next/server";
import { checkDbHealth } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function GET() {
  const server = getServerInfo();
  const db = await checkDbHealth();

  return NextResponse.json(
    {
      status: "ok",
      serverId: server.serverId,
      serverNumber: server.serverNumber,
      hostname: server.hostname,
      dbConnected: db.connected,
      dbError: db.error,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
