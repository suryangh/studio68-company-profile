import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteShell } from "@/components/SiteShell";
import { getServerInfo } from "@/lib/server-info";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio 68 | Independent Design & Engineering Collective",
  description:
    "Five-person design and engineering collective building web systems, editorial interfaces, and cloud infrastructure.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const server = getServerInfo();
  const user = await getCurrentUser();

  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <SiteShell
            serverId={server.serverId}
            serverNumber={server.serverNumber}
            currentUser={
              user
                ? {
                    nama: user.nama,
                    nim: user.nim,
                    peran: user.peran,
                  }
                : null
            }
          >
            {children}
          </SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
