import React from "react";
import { HomeHorizontalTrack } from "@/components/HomeHorizontalTrack";
import { dbMemberToTeamMember, getMembersFromDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { members, dbConnected, error } = await getMembersFromDb();
  const teamMembers = members.map(dbMemberToTeamMember);
  const server = getServerInfo();

  return (
    <HomeHorizontalTrack
      members={teamMembers}
      dbConnected={dbConnected}
      dbError={error}
      serverId={server.serverId}
    />
  );
}
