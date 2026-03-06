import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexusHire | Intelligent AI Recruitment",
  description: "Next-gen AI recruitment platform matching top talent with leading companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <main>{children}</main>
        <div className="glow-mesh" />
      </body>
    </html>
  );
}
