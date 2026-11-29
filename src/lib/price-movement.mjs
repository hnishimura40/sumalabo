export function isLargePriceMove(previous, current) {
  if (previous == null || current == null) return previous !== current;
  const delta = Math.abs(current - previous);
  return delta >= 10_000 || (delta >= 1_000 && delta / previous >= 0.2);
}
