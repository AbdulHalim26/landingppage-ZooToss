"use client";

import { useCallback, useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  replayOnHover?: boolean;
  idleRepeatMs?: number;
}

function formatNumber(
  value: number,
  decimals: number,
  separator: string,
  prefix: string,
  suffix: string
) {
  const fixed = decimals > 0 ? value : Math.round(value);
  const formatted = Intl.NumberFormat("en-US", {
    useGrouping: !!separator,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(fixed);
  return `${prefix}${
    separator ? formatted.replace(/,/g, separator) : formatted
  }${suffix}`;
}

export default function CountUp({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 1.4,
  className = "",
  startWhen = true,
  separator = ",",
  suffix = "",
  prefix = "",
  decimals = 0,
  replayOnHover = false,
  idleRepeatMs,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const initialVal = direction === "down" ? to : from;
  const motionValue = useMotionValue(initialVal);
  const replayingRef = useRef(false);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, {
    damping,
    stiffness,
  });

  const hasEntered = useInView(ref, { once: true, margin: "0px" });
  const isVisible = useInView(ref, { margin: "0px" });

  useEffect(() => {
    if (hasEntered && startWhen) {
      const timeoutId = setTimeout(() => {
        motionValue.set(direction === "down" ? from : to);
      }, delay * 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [hasEntered, startWhen, motionValue, direction, from, to, delay]);

  // Viewport-aware idle periodic count-up (e.g., for USDC Shop prices)
  useEffect(() => {
    if (!idleRepeatMs || !hasEntered || !isVisible || !startWhen) return;
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState !== "visible") {
        return;
      }
      const resetVal = direction === "down" ? to : from;
      motionValue.jump(resetVal);
      requestAnimationFrame(() => {
        motionValue.set(direction === "down" ? from : to);
      });
    }, idleRepeatMs);
    return () => clearInterval(interval);
  }, [idleRepeatMs, hasEntered, isVisible, startWhen, direction, to, from, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatNumber(
          latest,
          decimals,
          separator,
          prefix,
          suffix
        );
      }
    });

    return () => unsubscribe();
  }, [springValue, decimals, separator, prefix, suffix]);

  const handleMouseEnter = useCallback(() => {
    if (!replayOnHover || !hasEntered || replayingRef.current) return;
    replayingRef.current = true;
    const dipStart =
      direction === "down"
        ? to
        : decimals > 0
          ? 0
          : Math.floor(to * 0.45);
    motionValue.jump(dipStart);
    requestAnimationFrame(() => {
      motionValue.set(direction === "down" ? from : to);
      setTimeout(() => {
        replayingRef.current = false;
      }, 900);
    });
  }, [replayOnHover, hasEntered, direction, to, from, decimals, motionValue]);

  return (
    <span
      ref={ref}
      onMouseEnter={handleMouseEnter}
      className={`tabular-nums ${className}`}
    >
      {formatNumber(initialVal, decimals, separator, prefix, suffix)}
    </span>
  );
}
