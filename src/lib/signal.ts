// A rotating cross-section gives each strip a near and far edge. Only one
// frame loop draws all three strips, in a fixed 740 x 570 design space.
export function mountSignal(hero: HTMLElement) {
  const canvas = hero.querySelector('canvas');
  const button = hero.querySelector<HTMLButtonElement>('.signal-toggle');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx || !button || !window.IntersectionObserver || !window.ResizeObserver) return;
  const links = Array.from(hero.querySelectorAll<HTMLElement>('.discipline'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let visible = false,
    paused = button.dataset.paused === 'true';
  let small = false,
    frame = 0,
    last = 0,
    elapsed = 0;
  let dx = 0,
    dy = 0,
    px = 0,
    py = 0,
    hover = -1,
    focus = -1;
  const intensity = [0, 0, 0];
  const colors = ['#c1c4b9', '#ff7a38', '#a8b09c'];

  function paint() {
    ctx!.clearRect(0, 0, 740, 570);
    const cols = small ? 58 : 96,
      rows = small ? 9 : 13;
    const selected = focus >= 0 ? focus : hover;
    for (const lane of [2, 0, 1]) {
      const side = lane - 1;
      const active = selected === lane;
      const gain = selected === -1 ? 1 : active ? 1.15 : 0.18;
      intensity[lane] += (gain - intensity[lane]) * 0.18;
      ctx!.fillStyle = active ? '#ff7a38' : colors[lane];
      for (let col = 0; col < cols; col++) {
        const u = (col + ((elapsed * (small ? 3 : 5) + lane * 0.3) % 1)) / cols;
        const envelope = Math.min(1, u * 4, (1 - u) * 9);
        const phase = u * 7 - elapsed * 1.05;
        const twist = phase * 0.71 + side * 0.86;
        const z = Math.cos(twist);
        const y =
          287 +
          143 * Math.cos(Math.PI * u) +
          44 * Math.sin(phase) +
          side * (52 * Math.cos(u * 4.5 + elapsed * 0.63) + 24) +
          py * (20 + side * 9);
        const spread = 66 + 26 * Math.cos(phase * 0.85 + side);
        const pulse = Math.pow(Math.max(0, Math.cos(u * 6.28 - elapsed * 1.48 + side * 0.5)), 8);
        for (let row = 0; row < rows; row++) {
          const v = (row / (rows - 1)) * 2 - 1;
          const depth = v * z;
          const x = u * 740 + v * 30 * z + px * (18 + side * 8 + depth * 13);
          const wave = y + v * spread * Math.sin(twist) + v * v * 18 * z;
          const weight = 1 - v * v * 0.88;
          const size =
            (small ? 3.1 : 2.2) *
            (1 + 0.32 * depth + 0.7 * weight + 0.4 * pulse) *
            (side === 0 ? 1.17 : 1);
          ctx!.globalAlpha = Math.min(
            1,
            intensity[lane] *
              envelope *
              weight *
              (side === 0 || active ? 0.87 : 0.51) *
              (1 + 0.3 * depth + 0.68 * pulse),
          );
          ctx!.fillRect(x - size / 2, wave - size / 2, size, size);
        }
      }
    }
  }
  function resize() {
    const { width, height } = canvas!.getBoundingClientRect();
    if (!width || !height) return;
    small = width < 510;
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas!.width = Math.round(width * dpr);
    canvas!.height = Math.round(height * dpr);
    ctx!.setTransform(canvas!.width / 740, 0, 0, canvas!.height / 570, 0, 0);
    if (!reduced.matches) paint();
  }
  function tick(now: number) {
    if (!last || now - last >= (small ? 32 : 15)) {
      elapsed += Math.min(64, last ? now - last : 16) / 1000;
      last = now;
      px += (dx - px) * 0.09;
      py += (dy - py) * 0.09;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const enabled = !reduced.matches;
    button!.hidden = !enabled;
    canvas!.hidden = !enabled;
    button!.dataset.paused = String(paused);
    button!.textContent = paused ? '▶  Play motion' : 'Ⅱ  Pause motion';
    if (enabled && visible && !paused && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }
  }
  button.addEventListener(
    'click',
    () => {
      paused = !paused;
      sync();
    },
    options,
  );
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (!frame || e.pointerType !== 'mouse') return;
      dx = (e.clientX / innerWidth) * 2 - 1;
      dy = (e.clientY / innerHeight) * 2 - 1;
    },
    options,
  );
  hero.addEventListener(
    'pointerleave',
    () => {
      dx = dy = 0;
    },
    options,
  );
  links.forEach((a, i) => {
    a.addEventListener(
      'pointerenter',
      (e) => {
        if (e.pointerType === 'mouse') hover = i;
      },
      options,
    );
    a.addEventListener(
      'pointerleave',
      () => {
        hover = -1;
      },
      options,
    );
    a.addEventListener(
      'focus',
      () => {
        focus = i;
      },
      options,
    );
    a.addEventListener(
      'blur',
      () => {
        focus = -1;
      },
      options,
    );
  });
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const ro = new ResizeObserver(resize);
  io.observe(canvas);
  ro.observe(canvas);
  document.addEventListener('visibilitychange', sync, options);
  reduced.addEventListener('change', sync, options);
  intensity.fill(1);
  sync();
  resize();
  return () => {
    listeners.abort();
    io.disconnect();
    ro.disconnect();
    cancelAnimationFrame(frame);
    canvas.hidden = button.hidden = true;
  };
}
