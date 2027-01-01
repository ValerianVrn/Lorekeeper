/** The way to an opponent to reach has the same number of steps at every level: only the display */
export const WAY = 60;

/** 0 only once they are reached */
export const stepsLeft = ({ health, most }: { health: number; most: number }) =>
  Math.ceil((WAY * health) / most);

/** From 0, at the start of the whole way, to 1, in front of them */
export const nearness = ({ health, most }: { health: number; most: number }) => 1 - health / most;
