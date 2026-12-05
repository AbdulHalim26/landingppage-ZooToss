import ClickSpark from "@/components/reactbits/ClickSpark";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PitchSections from "@/components/sections/PitchSections";
import EconomyAndRoadmap from "@/components/sections/EconomyAndRoadmap";

export default function Home() {
  return (
    <ClickSpark
      sparkColor={["#FF7A1A", "#FFC21A", "#FF3D7F", "#19E6C1"]}
      shape="star"
      sparkCount={10}
      sparkSize={14}
      sparkRadius={34}
      duration={520}
      glow={0.6}
      ring={true}
      className="min-h-screen"
    >
      <div className="min-h-screen flex flex-col bg-[#0B101E] text-[#F8F5EC]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <PitchSections />
          <EconomyAndRoadmap />
        </main>
      </div>
    </ClickSpark>
  );
}
