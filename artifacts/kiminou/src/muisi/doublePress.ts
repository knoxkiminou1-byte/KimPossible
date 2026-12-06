/** A two-activation gate. Native button click covers mouse, touch, Enter and Space. */
export function createDoublePressGate(windowMs = 600) {
  if (!Number.isFinite(windowMs) || windowMs <= 0) throw new RangeError('Invalid activation window');
  let first: number | null = null;
  return {
    press(now: number): boolean {
      if (!Number.isFinite(now)) { first = null; return false; }
      if (first !== null && now >= first && now - first <= windowMs) {
        first = null;
        return true;
      }
      first = now;
      return false;
    },
    reset() { first = null; },
  };
}
