import type { CSSProperties, ReactNode, Ref } from "react";

export type HoloPreset =
  | "bursts"
  | "stars"
  | "shards"
  | "cosmos"
  | "rainbow"
  | "swirl"
  | "glitter"
  | "gold";

export interface HoloCardProps {
  image: string;
  backImage?: string;
  alt?: string;
  preset?: HoloPreset;
  foilColor?: string;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  tiltMax?: number;
  hoverScale?: number;
  radius?: number;
  width?: number;
  idle?: boolean;
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface GridDistortionProps {
  imageSrc: string;
  grid?: number;
  radius?: number;
  strength?: number;
  relaxation?: number;
  mode?: "drag" | "push" | "swirl";
  softness?: number;
  chroma?: number;
  idle?: number;
  clickRipple?: boolean;
  intro?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface ClickSparkHandle {
  spark: (x?: number, y?: number) => void;
}

export interface ClickSparkProps {
  sparkColor?: string | string[];
  shape?: "line" | "streak" | "dot" | "star";
  sparkCount?: number;
  sparkSize?: number;
  sparkWidth?: number;
  sparkRadius?: number;
  duration?: number;
  easing?: "ease-out" | "ease-in-out" | "ease-in" | "linear" | "spring";
  randomness?: number;
  gravity?: number;
  spread?: number;
  direction?: number;
  glow?: number;
  ring?: boolean;
  layer?: "front" | "back";
  extraScale?: number;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  ref?: Ref<ClickSparkHandle>;
}
