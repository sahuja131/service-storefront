import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Technical Services | Local preview",
  description: "Compare scoped software, automation and data projects for small teams.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
