import os from "node:os";

export interface ServerInfo {
  serverId: string;
  serverNumber: string;
  hostname: string;
}

export function getServerInfo(): ServerInfo {
  const hostname = os.hostname();
  const serverNumber = process.env.SERVER_NUMBER?.trim() || "1";
  const serverId = process.env.SERVER_ID?.trim() || `SERVER ${serverNumber}`;

  return {
    serverId,
    serverNumber,
    hostname,
  };
}
