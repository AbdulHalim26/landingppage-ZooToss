import { ZOOTOSS_LINKS } from "@/data/zootoss";
import SoundToggle from "./SoundToggle";

// Navbar island: kapsul krem chunky mengambang di atas tengah (tetap terlihat saat scroll).
// Desktop: logo + link section + Play Now. HP: link section disembunyikan (logo + Play Now).
export default function Navbar() {
  return (
    <header className="nav-island">
      <nav aria-label="Utama" className="nav-inner">
        <a href="#top" className="nav-logo" aria-label="Zoo Toss — ke atas">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-zootoss-128.webp" alt="" width={128} height={115} />
        </a>
        <ul className="nav-links">
          <li><a href="#gameplay">Gameplay</a></li>
          <li><a href="#animals">Animals</a></li>
        </ul>
        <SoundToggle />
        <a className="zt-play nav-play" href={ZOOTOSS_LINKS.liveDemo} target="_blank" rel="noopener noreferrer">
          Play Now
        </a>
      </nav>
    </header>
  );
}
