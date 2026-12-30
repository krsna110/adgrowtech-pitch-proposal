export function initMotion() {
  if (!('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add('arrived');
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -6%' },
  );
  document.querySelectorAll('[data-motion]').forEach((node) => observer.observe(node));
  function stop() {
    observer.disconnect();
    motion.removeEventListener('change', stop);
    window.removeEventListener('pagehide', stop);
  }
  motion.addEventListener('change', stop);
  window.addEventListener('pagehide', stop);
}
