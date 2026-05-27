import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halo Mirror — Clinical red light in your morning routine",
  description:
    "A vanity mirror with clinical 660nm + 850nm LEDs in the frame. Same five minutes you already spend at the mirror. No masks, no dedicated sessions.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2ECE3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bone text-ink antialiased">{children}</body>
    </html>
  );
}
