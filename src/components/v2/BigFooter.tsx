import { ZOOTOSS_LINKS } from "@/data/zootoss";
import FooterParade from "./FooterParade";
import ConfettiPlay from "./ConfettiPlay";

// Big footer = section penutup + footer jadi satu:
// atas: adegan diorama courtyard (render dari game) dengan sinar berputar, ajakan main besar ("Ready to toss?" +
// Play Now ber-confetti) dan barisan hewan yang bisa diklik / diberi makan; bawah: panel navy berisi logo,
// navigasi, info jaringan & kontrak, sosial media, copyright.
// Link sosial media sengaja masih kosong (menunggu akun resmi dari AD) → tampil "Soon" dan tidak bisa diklik.
const EXPLORER = "https://sepolia.basescan.org";
const NFT_CONTRACT = "0x28B722c0E68Dd3bE03f7199C4d3434B404aE0356";
const SHOP_CONTRACT = "0x4A5567Bf2F22D606bC319F882549a5F3209D4d16";
const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;

const SOCIALS = [
  { id: "x", label: "X", href: "" },
  { id: "discord", label: "Discord", href: "" },
  { id: "telegram", label: "Telegram", href: "" },
];

export default function BigFooter() {
  return (
    <footer id="play" className="big-footer" aria-labelledby="play-title">
      {/* adegan: diorama courtyard game (render landing-render, shot footer-zoo) + sinar di belakang judul */}
      <div className="footer-scene">
        <picture className="footer-bg">
          <source media="(orientation: portrait)" srcSet="/images/footer/zoo-mobile.webp" width={1080} height={1404} />
          <img src="/images/footer/zoo-desktop.webp" alt="" width={2560} height={1024} loading="lazy" decoding="async" />
        </picture>
        <div className="footer-rays" aria-hidden="true" />

        <div className="footer-cta">
          <h2 id="play-title" className="zt-section-title footer-title" data-reveal="pop">
            Ready to toss?
          </h2>
          <p className="footer-lead" data-reveal="rise">Grab some food, find your animals and start your zoo.</p>
          <ConfettiPlay href={ZOOTOSS_LINKS.liveDemo}>Play Now</ConfettiPlay>
          <p className="footer-hint">Tip: tap an animal, or toss food near one.</p>
        </div>

        <FooterParade />
      </div>

      <div className="footer-base">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-zootoss-128.webp" alt="Zoo Toss" width={128} height={115} loading="lazy" />
            <p>Throw food, catch voxel animals, battle and mint your Champions.</p>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              <li><a href="#gameplay">Gameplay</a></li>
              <li><a href="#animals">Animals</a></li>
              <li><a href="#wallet">Connect Wallet</a></li>
              <li><a href="#mint">Mint NFT</a></li>
              <li><a href={ZOOTOSS_LINKS.liveDemo} target="_blank" rel="noopener noreferrer">Play Now ↗</a></li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3>Network</h3>
            <ul>
              <li className="footer-note">Base Sepolia testnet</li>
              <li><a href="https://faucet.circle.com/" target="_blank" rel="noopener noreferrer">USDC faucet ↗</a></li>
              <li><a href="https://faucet.quicknode.com/base/sepolia" target="_blank" rel="noopener noreferrer">ETH faucet (gas) ↗</a></li>
              <li>
                <a href={`${EXPLORER}/address/${NFT_CONTRACT}`} target="_blank" rel="noopener noreferrer">
                  NFT contract <code>{short(NFT_CONTRACT)}</code>
                </a>
              </li>
              <li>
                <a href={`${EXPLORER}/address/${SHOP_CONTRACT}`} target="_blank" rel="noopener noreferrer">
                  Shop contract <code>{short(SHOP_CONTRACT)}</code>
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Follow</h3>
            <ul className="footer-socials">
              {SOCIALS.map((s) =>
                s.href ? (
                  <li key={s.id}>
                    <a className="footer-social" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ) : (
                  <li key={s.id}>
                    <span className="footer-social is-soon" aria-disabled="true">
                      {s.label} <small>Soon</small>
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <p className="footer-copy">© 2026 Zoo Toss</p>
      </div>
    </footer>
  );
}
