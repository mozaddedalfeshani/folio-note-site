export function stepIndexForProgress(progress: number, stepCount: number) {
  const rawIndex = Math.floor(progress * stepCount);
  return Math.min(Math.max(rawIndex, 0), stepCount - 1);
}
