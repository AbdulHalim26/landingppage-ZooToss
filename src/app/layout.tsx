import type { Metadata } from "next";
import { Fredoka, Luckiest_Guy } from "next/font/google";
import "./globals.css";

// Font art direction: Luckiest Guy (judul/tombol) + Fredoka (teks)
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const luckiest = Luckiest_Guy({
  variable: "--font-luckiest",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Zoo Toss — Play like Roblox. Pay in Stablecoin.",
  description:
    "Play like Roblox. Pay in Stablecoin. Instant 3D voxel throw-and-collect browser game with 9 biomes, 68+ voxel animals, and live Circle USDC on Base.",
  openGraph: {
    title: "Zoo Toss — Play like Roblox. Pay in Stablecoin.",
    description:
      "9 Biomes · 68+ Voxel Animals · Live Base Sepolia USDC Shop · Zero-Friction Browser 3D.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${luckiest.variable} antialiased`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
