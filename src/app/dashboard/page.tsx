import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { getContactMessagesFromDb, getMembersFromDb } from "@/lib/db";
import { getServerInfo } from "@/lib/server-info";
import { MarqueeHeader } from "@/components/MarqueeHeader";
import { AnimatedBorders } from "@/components/AnimatedBorders";
import { DashboardClient } from "@/components/DashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Studio 68",
  description:
    "Dashboard Anggota Studio 68 untuk mengelola data anggota kelompok dan pesan masuk dari MySQL.",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const server = getServerInfo();
  const [membersResult, messagesResult] = await Promise.all([
    getMembersFromDb(),
    getContactMessagesFromDb(),
  ]);

  return (
    <div style={{ padding: "0 var(--side-padding)" }}>
      <div className="relative">
        <AnimatedBorders left right bottom />

        <MarqueeHeader
          text="Member Dashboard / MySQL Integrated Database Control"
          srTitle="Studio 68 Member Dashboard"
        />

        <DashboardClient
          user={user}
          initialServer={server}
          initialMembers={membersResult.members}
          initialMessages={messagesResult.messages}
          initialDbConnected={membersResult.dbConnected && messagesResult.dbConnected}
          initialDbError={membersResult.error || messagesResult.error}
        />
      </div>
    </div>
  );
}
