"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  className?: string;
};

// Video latar tanpa suara yang hanya diputar saat terlihat di layar (hemat baterai/CPU).
// Saat "kurangi gerakan" aktif di sistem, video tidak diputar dan poster yang tampil.
export default function AutoplayVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const apply = () => {
      if (visible && !reduce.matches) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      apply();
    }, { threshold: 0.25 });
    io.observe(video);
    reduce.addEventListener("change", apply);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", apply);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
