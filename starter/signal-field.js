/** Original restrained particle field. No dependencies or external requests.
 * Decorative only. Mount using mountSignalField(canvas); call disposer on unmount.
 * The supplied SVG remains behind the canvas when motion is off.
 */
export function mountSignalField(canvas, options = {}) {
  if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('Expected canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};
  const config = { mobileBreakpoint: 768, maxDpr: 1.5, pointerParallax: false, ...options };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let width = 0, height = 0, frame = 0, running = false, visible = true, disposed = false;
  let pixelRatio = 1;
  let targetPx = 0, targetPy = 0, currentPx = 0, currentPy = 0;
  // Seeded positions are coherent instead of random, decorative constellations.
  function draw(seconds) {
    ctx.clearRect(0, 0, width, height);
    currentPx += (targetPx - currentPx) * 0.06;
    currentPy += (targetPy - currentPy) * 0.06;
    const mobile = width < config.mobileBreakpoint;
    const rows = mobile ? 12 : 22, cols = mobile ? 23 : 40;
    const workWidth = mobile ? width * .9 : width * .68;
    const originX = (mobile ? width * .07 : width * .33) + (mobile ? 0 : currentPx * 10);
    const originY = height * .50 + (mobile ? 0 : currentPy * 8);
    for (let row = 0; row < rows; row++) {
      const v = row / (rows - 1), spread = (v - .5) * height * .53;
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const envelope = Math.sin(Math.PI * (u * .86 + .10));
        const phase = u * 5.6 + v * 1.85 + seconds * .32;
        const x = originX + u * workWidth + Math.sin(v * 5 + u * 3) * width * .012;
        const y = originY + spread * (.45 + .7 * u) + Math.sin(phase) * height * .105 - u * height * .18;
        const fade = Math.max(0, Math.min(1, u * 2.5)) * (1 - .55 * Math.pow(Math.abs(v - .5) * 2, 2));
        const isAccent = Math.abs(v - (.53 + .12 * Math.sin(u * 3.4))) < .055;
        ctx.fillStyle = isAccent
          ? 'rgba(255,122,56,' + (.22 + .68 * fade * envelope).toFixed(3) + ')'
          : 'rgba(168,176,156,' + (.075 + .30 * fade * envelope).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(x, y, (isAccent ? 1.75 : 1.05) * (.66 + .40 * u), 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(0, Math.round(rect.width));
    height = Math.max(0, Math.round(rect.height));
    pixelRatio = Math.min(window.devicePixelRatio || 1, config.maxDpr);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (!motion.matches) draw(0);
    reconcile();
  }
  function tick(now) {
    if (!running || disposed) return;
    draw(now / 1000);
    frame = requestAnimationFrame(tick);
  }
  function reconcile() {
    const shouldRun = !disposed && visible && !document.hidden && !motion.matches && width > 0 && height > 0;
    canvas.style.visibility = motion.matches ? 'hidden' : 'visible';
    if (shouldRun && !running) { running = true; frame = requestAnimationFrame(tick); }
    if (!shouldRun && running) { running = false; cancelAnimationFrame(frame); frame = 0; }
  }
  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  const intersectionObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; reconcile(); }, { threshold: 0.01 })
    : null;
  const onPointerMove = (e) => {
    if (!config.pointerParallax || !finePointer.matches || motion.matches || width < config.mobileBreakpoint) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  resizeObserver?.observe(canvas);
  intersectionObserver?.observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  if (config.pointerParallax) window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', reconcile);
  motion.addEventListener?.('change', reconcile);
  resize();
  return () => {
    if (disposed) return;
    disposed = true;
    running = false;
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
    window.removeEventListener('resize', resize);
    if (config.pointerParallax) window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', reconcile);
    motion.removeEventListener?.('change', reconcile);
    ctx.clearRect(0, 0, width, height);
    canvas.style.visibility = 'hidden';
  };
}
