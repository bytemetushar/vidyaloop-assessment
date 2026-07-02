export function applyReverseScoring(value: number, reverseScored: boolean): number {
  if (!reverseScored) return value;
  return 6 - value;
}
