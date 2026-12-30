/** Original restrained particle field. No dependencies or external requests.
 * Decorative only. Mount using mountSignalField(canvas); call disposer on unmount.
 * The supplied SVG remains behind the canvas when motion is off.
 */
export function mountSignalField(canvas, options = {}) {
  if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('Expected canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};
  const config = { mobileBreakpoint: 768, maxDpr: 1.5, pointerParallax: false, mode: 'dots', ...options };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let width = 0, height = 0, frame = 0, running = false, visible = true, disposed = false;
  let pixelRatio = 1, startTime = 0;
  let targetPx = 0, targetPy = 0, currentPx = 0, currentPy = 0;
  // Seeded positions are coherent instead of random, decorative constellations.
  function drawPixelSculpture(seconds) {
    ctx.clearRect(0, 0, width, height);
    if (!startTime) startTime = seconds;
    const elapsed = Math.max(0, seconds - startTime);
    const settle = Math.min(1, elapsed / 0.45);
    const mobile = width < config.mobileBreakpoint;
    const startX = (mobile ? width * 0.05 : width * 0.42) + (mobile ? 0 : currentPx * 8);
    const spanX = mobile ? width * 0.90 : width * 0.54;
    const baseY = (mobile ? height * 0.84 : height * 0.72) + (mobile ? 0 : currentPy * 6);
    const riseY = mobile ? height * 0.16 : height * 0.48;
    const time = seconds * 0.26;

    // Three coherent rising paths (Marketing, Digital Products, AI Automation) with fine 2-3px print particles
    const paths = [
      { offset: -0.06, freq: 3.1, amp: 0.055, color: 'rgba(168,176,156,', maxAlpha: 0.62, size: 2 },
      { offset: 0.0, freq: 3.6, amp: 0.075, color: 'rgba(255,122,56,', maxAlpha: 0.95, size: 3 },
      { offset: 0.06, freq: 2.7, amp: 0.045, color: 'rgba(245,243,237,', maxAlpha: 0.42, size: 2 },
    ];

    const cols = mobile ? 72 : 130;
    const scatterRows = 9;

    for (let pIdx = 0; pIdx < paths.length; pIdx++) {
      const p = paths[pIdx];
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        if (u > settle) continue;
        const envelope = Math.sin(Math.PI * (0.06 + u * 0.88));
        const x = startX + u * spanX;
        const curveY = baseY - u * riseY + Math.sin(u * p.freq + time + pIdx * 0.8) * height * p.amp + p.offset * height * (1 - u * 0.45);

        // Core fine particle on the path
        const coreAlpha = (0.14 + p.maxAlpha * envelope).toFixed(3);
        ctx.fillStyle = p.color + coreAlpha + ')';
        ctx.fillRect(Math.round(x), Math.round(curveY), p.size, p.size);

        // Fine print-dithered micro-particles flanking the path
        for (let s = 1; s < scatterRows; s++) {
          const hash = Math.sin(c * 12.9898 + s * 78.233 + pIdx * 37.719) * 43758.5453;
          const frac = hash - Math.floor(hash);
          if (frac > 0.42 - s * 0.035) continue;
          const dy = ((s % 2 === 0 ? 1 : -1) * (s * 4.5 + frac * 10)) * (1 - u * 0.25);
          const dx = (frac - 0.5) * 6;
          const subAlpha = Math.max(0.04, (p.maxAlpha * envelope * (1 - s / scatterRows) * 0.55)).toFixed(3);
          ctx.fillStyle = p.color + subAlpha + ')';
          ctx.fillRect(Math.round(x + dx), Math.round(curveY + dy), 2, 2);
        }
      }
    }
  }
  function draw(seconds) {
    currentPx += (targetPx - currentPx) * 0.06;
    currentPy += (targetPy - currentPy) * 0.06;
    if (config.mode === 'pixel') {
      drawPixelSculpture(seconds);
      return;
    }
    ctx.clearRect(0, 0, width, height);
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
