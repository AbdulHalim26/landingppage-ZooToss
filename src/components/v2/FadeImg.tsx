"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

// <img> yang baru tampil (fade) setelah gambarnya selesai dimuat, supaya tidak "nongol" setengah jadi.
// Kalau gambar sudah selesai sebelum hidrasi (onLoad terlewat), dicek lewat img.complete.
export default function FadeImg({ className = "", alt = "", ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img?.complete || !img.naturalWidth) return;
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, [rest.src]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      alt={alt}
      className={`fade-img${loaded ? " is-loaded" : ""}${className ? ` ${className}` : ""}`}
      onLoad={() => setLoaded(true)}
      {...rest}
    />
  );
}
