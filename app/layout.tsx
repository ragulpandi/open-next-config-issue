import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next Prisma SQLite",
  description: "Next.js + Prisma + SQLite with better-sqlite3 driver adapter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
