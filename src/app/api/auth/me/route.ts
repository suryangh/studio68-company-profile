import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  const server = getServerInfo();
  return NextResponse.json(
    {
      authenticated: Boolean(user),
      user,
      serverId: server.serverId,
      serverNumber: server.serverNumber,
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
}
