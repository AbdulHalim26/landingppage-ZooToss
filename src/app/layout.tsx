import type { Metadata } from "next";
import {
  Fredoka,
  JetBrains_Mono,
  Luckiest_Guy,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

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

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${jakarta.variable} ${fredoka.variable} ${luckiest.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F7F5] text-[#0B0F0D] selection:bg-[#22C55E]/25 selection:text-[#0B0F0D]">
        {children}
      </body>
    </html>
  );
}
