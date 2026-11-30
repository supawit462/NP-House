// Marks blocks with .in the first time they scroll into view (motion.css does the rest),
// and makes pill buttons lean toward the mouse. Returns a cleanup function.
export default function startMotion() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.m, .lines-h, .float, .stage, .bento, .mini, .contact-pic, .foot-r').forEach(el => {
    [...el.children].forEach((c, i) => c.style.setProperty('--i', i)); // stagger order
    io.observe(el);
  });

  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return () => io.disconnect();

  let pill = null, frame = 0, x = 0, y = 0;
  const release = () => { if (pill) pill.style.translate = ''; pill = null; };
  const draw = () => {
    frame = 0;
    if (pill) pill.style.translate = `${x}px ${y}px`;
  };
  const move = e => {
    const p = e.target.closest?.('.pill');
    if (p !== pill) { release(); pill = p; }
    if (!p) return;
    const r = p.getBoundingClientRect();
    x = Math.max(-8, Math.min(8, (e.clientX - r.left - r.width / 2) * 0.12));
    y = Math.max(-6, Math.min(6, (e.clientY - r.top - r.height / 2) * 0.25));
    frame ||= requestAnimationFrame(draw);
  };
  addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', release);
  return () => {
    io.disconnect();
    cancelAnimationFrame(frame);
    removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', release);
  };
}
