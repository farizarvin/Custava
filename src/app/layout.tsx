import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingCTA from "@/components/FloatingCTA";

export const metadata: Metadata = {
  title: "CUSTAVA - Jasa Styling Avatar Roblox Murah Rp10k",
  description: "Jasa styling avatar Roblox terpercaya dengan harga super murah mulai dari Rp10k. Glow up avatar lo sekarang! Manual curated, no AI.",
  keywords: ["jasa styling avatar roblox", "styling roblox murah", "avatar roblox keren", "custava", "glow up avatar"],
  authors: [{ name: "CUSTAVA" }],
  openGraph: {
    title: "CUSTAVA - Jasa Styling Avatar Roblox Murah Rp10k",
    description: "Your Avatar, Your Drip. Glow up avatar Roblox lo dengan harga mulai Rp10k!",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "CUSTAVA - Jasa Styling Avatar Roblox",
    description: "Your Avatar, Your Drip. Mulai Rp10k!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen overflow-x-hidden">
        <div className="min-h-screen overflow-x-hidden">
          <Navbar />
          <main className="min-w-0">{children}</main>
          <FloatingCTA />
        </div>
      </body>
    </html>
  );
}
