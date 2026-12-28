/** What one health bar holds. More health is shown as bars laid over each other */
export const BAR_HEALTH = 250;

export interface Layers {
  /** Share of each bar that is still full, from the last one to be lost to the first */
  bars: number[];
  /** Bars that still hold some health */
  left: number;
  /** Width of the track: a fighter with less than one bar has a shorter one, full at the start */
  track: number;
}

export function healthLayers(health: number, most: number): Layers {
  const share = (value: number) => Math.min(1, Math.max(0, value / BAR_HEALTH));
  const count = Math.max(1, Math.ceil(most / BAR_HEALTH));
  return {
    bars: Array.from({ length: count }, (_, index) => share(health - index * BAR_HEALTH)),
    left: Math.ceil(health / BAR_HEALTH),
    track: share(most),
  };
}
