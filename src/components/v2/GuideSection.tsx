import type { CSSProperties, ReactNode } from "react";

// Section panduan bernomor (dipakai Connect Wallet & Mint NFT): judul + kartu langkah.
// Visual tiap langkah = tangkapan UI game asli (public/images/guide, ditangkap dari game live pada DPR 2).
// Satu layar = satu section di desktop; di HP kartu menumpuk. Dengan `aside`: langkah = baris ringkas di kiri,
// isi besar (kartu NFT) di kanan.
export interface GuideStep {
  title: string;
  text: ReactNode;
  /** gambar UI game (lebar, tinggi asli) — atau `visual` untuk isi khusus (mis. tombol tautan) */
  img?: { src: string; w: number; h: number; alt: string };
  visual?: ReactNode;
}

export default function GuideSection({
  id,
  title,
  lead,
  steps,
  aside,
}: {
  id: string;
  title: string;
  lead: string;
  steps: GuideStep[];
  /** isi besar di samping langkah (Mint: kartu NFT); langkah jadi baris ringkas di kiri */
  aside?: ReactNode;
}) {
  const list = (
    <ol className={`guide-steps${aside ? " is-rows" : ""}`} style={{ "--cols": steps.length } as CSSProperties}>
      {steps.map((s, i) => (
        <li key={s.title} className="guide-card" data-reveal="toss" style={{ "--i": i } as CSSProperties}>
          <span className="guide-num" aria-hidden="true">{i + 1}</span>
          <div className="guide-shot">
            {s.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.img.src} alt={s.img.alt} width={s.img.w} height={s.img.h} loading="lazy" decoding="async" />
            ) : (
              s.visual
            )}
          </div>
          <div className="guide-body">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <section id={id} className="guide" aria-labelledby={`${id}-title`}>
      <div className="guide-head">
        <h2 id={`${id}-title`} className="zt-section-title" data-reveal="pop">
          {title}
        </h2>
        <p className="guide-lead" data-reveal="rise">{lead}</p>
      </div>

      {aside ? (
        <div className="guide-layout">
          {list}
          {aside}
        </div>
      ) : (
        list
      )}
    </section>
  );
}
