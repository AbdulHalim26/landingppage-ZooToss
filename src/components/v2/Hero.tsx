import HeroBackdrop from "./HeroBackdrop";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Zoo Toss">
      <HeroBackdrop />
      <div className="hero-content">
        <h1 className="hero-title">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-logo" src="/images/logo-zootoss.webp" alt="Zoo Toss" width={1100} height={992} />
        </h1>
        <p className="hero-motto">
          Play like Roblox. Pay in <span className="hero-motto-gold">Stablecoin.</span>
        </p>
        <a className="zt-play" href={ZOOTOSS_LINKS.liveDemo} target="_blank" rel="noopener noreferrer">
          Play Now
        </a>
      </div>
    </section>
  );
}
