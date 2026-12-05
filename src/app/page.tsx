import { MotionConfig } from "motion/react";
import ClickSpark from "@/components/reactbits/ClickSpark";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PitchSections from "@/components/sections/PitchSections";
import EconomyAndRoadmap from "@/components/sections/EconomyAndRoadmap";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={["#16A34A", "#22C55E", "#0B0F0D", "#4ADE80"]}
        shape="star"
        sparkCount={10}
        sparkSize={14}
        sparkRadius={34}
        duration={500}
        glow={0.35}
        ring={true}
        className="min-h-screen"
      >
        <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F4F7F5] text-[#0B0F0D]">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <PitchSections />
            <EconomyAndRoadmap />
          </main>
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
