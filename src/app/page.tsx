import Navbar from "@/components/v2/Navbar";
import Hero from "@/components/v2/Hero";
import GameplayOverview from "@/components/v2/GameplayOverview";
import AnimalsBiomes from "@/components/v2/AnimalsBiomes";
import SkyDecor from "@/components/v2/SkyDecor";
import MotionLayer from "@/components/v2/MotionLayer";
import { ConnectGuide, MintGuide } from "@/components/v2/Guides";
import BigFooter from "@/components/v2/BigFooter";

// Landing page v3 (art direction "Sunny Voxel Diorama"): navbar island + 5 section + big footer.
// Section: Hero → Gameplay overview video → Animals & Biome → Connect Wallet → Mint NFT → big footer.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* zona langit: gradasi biru muda + tepi tanah voxel di atas + awan & makanan voxel melayang */}
        <div className="sky-zone">
          <div className="ground-edge" aria-hidden="true" />
          <SkyDecor />
          <GameplayOverview />
          <AnimalsBiomes />
          <ConnectGuide />
          <MintGuide />
        </div>
      </main>
      <BigFooter />
      <MotionLayer />
    </>
  );
}
