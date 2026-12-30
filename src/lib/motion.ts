/**
 * Centralized progressive-enhancement motion engine.
 * Content is always visible without JS or under prefers-reduced-motion.
 * Rapid scrolling, keyboard focus, and hash deep-links immediately reveal targets.
 */
export function initMotion(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const maskEls = Array.from(document.querySelectorAll<HTMLElement>('[data-mask-reveal]'));
  const settleEls = Array.from(document.querySelectorAll<HTMLElement>('[data-settle]'));
  const drawEls = Array.from(document.querySelectorAll<HTMLElement>('[data-svg-draw]'));
  const pixelEls = Array.from(document.querySelectorAll<HTMLElement>('[data-pixel-grid]'));

  const showAll = () => {
    revealEls.forEach((el) => el.setAttribute('data-reveal', 'visible'));
    maskEls.forEach((el) => el.setAttribute('data-mask-reveal', 'visible'));
    settleEls.forEach((el) => el.setAttribute('data-settle', 'visible'));
    drawEls.forEach((el) => el.setAttribute('data-svg-draw', 'visible'));
    pixelEls.forEach((el) => el.setAttribute('data-pixel-grid', 'visible'));
  };

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
    return () => {};
  }

  document.documentElement.classList.add('js-motion');

  const markVisible = (el: HTMLElement, attr: string) => {
    if (el.getAttribute(attr) !== 'visible') {
      el.setAttribute(attr, 'visible');
    }
  };

  const revealIfNearViewport = (el: HTMLElement, attr: string) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.02) {
      markVisible(el, attr);
      return true;
    }
    return false;
  };

  const tracked: { el: HTMLElement; attr: string }[] = [
    ...revealEls.map((el) => ({ el, attr: 'data-reveal' })),
    ...maskEls.map((el) => ({ el, attr: 'data-mask-reveal' })),
    ...settleEls.map((el) => ({ el, attr: 'data-settle' })),
    ...drawEls.map((el) => ({ el, attr: 'data-svg-draw' })),
    ...pixelEls.map((el) => ({ el, attr: 'data-pixel-grid' })),
  ];

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        for (const item of tracked) {
          if (item.el === target) {
            markVisible(target, item.attr);
          }
        }
        io.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0.02 }
  );

  for (const { el, attr } of tracked) {
    if (!revealIfNearViewport(el, attr)) {
      el.setAttribute(attr, 'pending');
      io.observe(el);
    }
  }

  // Rapid-scroll safety net: never leave scrolled-past elements hidden
  let scrollRaf = 0;
  const onScroll = () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      for (const { el, attr } of tracked) {
        if (el.getAttribute(attr) === 'pending' && revealIfNearViewport(el, attr)) {
          el.style.transitionDelay = '0ms';
          io.unobserve(el);
        }
      }
    });
  };

  // Focus & deep-link safety net: focused or anchored elements reveal immediately
  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    for (const { el, attr } of tracked) {
      if (el.contains(target) || target.contains(el)) {
        markVisible(el, attr);
        io.unobserve(el);
      }
    }
  };

  const onHashChange = () => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const anchor = document.getElementById(id);
    if (!anchor) return;
    for (const { el, attr } of tracked) {
      if (el.contains(anchor) || anchor.contains(el) || el.getBoundingClientRect().top <= window.innerHeight) {
        markVisible(el, attr);
        io.unobserve(el);
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('focusin', onFocusIn);
  window.addEventListener('hashchange', onHashChange);

  return () => {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    io.disconnect();
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('focusin', onFocusIn);
    window.removeEventListener('hashchange', onHashChange);
  };
}
