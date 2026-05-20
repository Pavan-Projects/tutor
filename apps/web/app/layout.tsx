import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tutor",
  description: "Production-ready Turborepo monorepo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
