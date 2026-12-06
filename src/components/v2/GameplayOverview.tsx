import type { CSSProperties } from "react";
import AutoplayVideo from "./AutoplayVideo";

// Section 2 — Gameplay overview (v3): latar putih, video dalam frame chunky (panel navy tebal + elevasi),
// lalu 3 kartu fitur utama. Video sementara = rekaman gameplay lama (demo.mp4, dikompres); nanti diganti
// video simulasi tanpa UI (rencana di catatan landing-v2-plan). Ilustrasi kartu dirender dari aset game asli
// (art-direction/tools/landing-render, shot feat-*).
const FEATURES = [
  {
    id: "throw",
    title: "Throw & Collect",
    text: "Toss food down the track, land it near an animal and bring it home to your pen.",
  },
  {
    id: "battle",
    title: "Battle",
    text: "Build a team of 3 and battle other players. Pick the right elements to win.",
  },
  {
    id: "nft",
    title: "Collect as NFT",
    text: "Win 10 battles to make your animal a Champion, then mint it as an NFT.",
  },
] as const;

export default function GameplayOverview() {
  return (
    <section id="gameplay" className="gameplay" aria-labelledby="gameplay-title">
      <div className="gameplay-inner">
        {/* layar pertama section: judul + video harus muat 1 layar (ukuran video ikut tinggi layar) */}
        <div className="gameplay-screen">
          <h2 id="gameplay-title" className="zt-section-title" data-reveal="pop">
            Throw. Catch. Battle.
          </h2>

          <div className="gameplay-frame" data-reveal="rise">
            <AutoplayVideo className="gameplay-video" src="/video/gameplay-demo.mp4" poster="/images/gameplay-demo-poster.jpg" />
          </div>
        </div>

        <ul className="features">
          {FEATURES.map((f, i) => (
            <li key={f.id} className="feature-card" data-reveal="toss" style={{ "--i": i } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/features/${f.id}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
              <div className="feature-body">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
