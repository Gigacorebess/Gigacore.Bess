import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://gigacore.systems"),
  title: {
    default: "GigaCore | Red Mud to Critical Minerals",
    template: "%s | GigaCore"
  },
  description:
    "GigaCore. Enterprise platform for critical-minerals recovery from red mud (bauxite residue).",
  applicationName: "GigaCore",
  openGraph: {
    title: "GigaCore | Red Mud to Critical Minerals",
    description:
      "GigaCore. Enterprise platform for critical-minerals recovery from red mud (bauxite residue).",
    url: "https://gigacore.systems",
    siteName: "GigaCore",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "GigaCore | Red Mud to Critical Minerals",
    description:
      "GigaCore. Enterprise platform for critical-minerals recovery from red mud (bauxite residue)."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
