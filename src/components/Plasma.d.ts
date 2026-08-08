import type { ComponentType } from "react";

export type PlasmaDirection = "forward" | "reverse" | "pingpong";

export type PlasmaProps = {
  color?: string;
  speed?: number;
  direction?: PlasmaDirection;
  scale?: number;
  opacity?: number;
  mouseInteractive?: boolean;
  renderScale?: number;
  maxDpr?: number;
  targetFps?: number;
  iterations?: number;
};

export const Plasma: ComponentType<PlasmaProps>;
export default Plasma;
