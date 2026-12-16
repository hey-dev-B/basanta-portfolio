const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Eased horizontal scroll of a snap carousel: smoother and more consistent than the browser's own.
 * Snap is lifted during the move so it does not fight the animation. Returns a cancel function.
 */
export function smoothScrollX(el: HTMLElement, target: number, ms: number, onDone?: () => void) {
  const to = Math.max(0, Math.min(target, el.scrollWidth - el.clientWidth));
  const from = el.scrollLeft;
  const start = performance.now();
  let frame = 0;
  el.style.scrollSnapType = "none";
  const finish = () => { el.style.scrollSnapType = ""; onDone?.(); };
  if (ms <= 0 || from === to) { el.scrollLeft = to; finish(); return () => {}; }
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    el.scrollLeft = from + (to - from) * easeInOut(t);
    if (t < 1) frame = requestAnimationFrame(step);
    else finish();
  };
  frame = requestAnimationFrame(step);
  return () => { cancelAnimationFrame(frame); el.style.scrollSnapType = ""; };
}
