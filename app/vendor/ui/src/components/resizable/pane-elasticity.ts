const MAX_STRETCH = 64;
const RESISTANCE = 0.55;
const MAX_STRETCH_FRACTION = 0.99;
const RETURN_DURATION = 280;
const DAMPING = 8;
const FREQUENCY = 10;

export function elasticPaneSize(value: number, min: number, max: number): number {
  const edge = Math.min(max, Math.max(min, value));
  const distance = value - edge;
  const limit = Math.min(MAX_STRETCH, min / 2);
  if (limit <= 0) return edge;
  return edge + (distance * RESISTANCE) / (1 + Math.abs(distance * RESISTANCE) / limit);
}

/** Recover pointer-space distance when a new drag grabs an already stretched pane. */
export function unstretchedPaneSize(value: number, min: number, max: number): number {
  const edge = Math.min(max, Math.max(min, value));
  const distance = value - edge;
  const limit = Math.min(MAX_STRETCH, min / 2);
  if (limit <= 0) return edge;
  return (
    edge +
    distance / (RESISTANCE * (1 - Math.min(Math.abs(distance) / limit, MAX_STRETCH_FRACTION)))
  );
}

/** Animate actual pane geometry so content reflows and the divider follows the same boundary. */
export function returnPaneToBound({
  from,
  to,
  write,
  complete,
}: {
  from: number;
  to: number;
  write: (value: number) => void;
  complete: () => void;
}): () => void {
  let started: number | null = null;
  let frame = requestAnimationFrame(tick);
  function tick(now: number): void {
    started ??= now;
    const progress = Math.min(1, (now - started) / RETURN_DURATION);
    if (progress === 1) {
      write(to);
      complete();
      return;
    }
    const displacement = Math.exp(-DAMPING * progress) * Math.cos(FREQUENCY * progress);
    write(to + (from - to) * displacement);
    frame = requestAnimationFrame(tick);
  }
  return () => {
    cancelAnimationFrame(frame);
  };
}
