import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon, NextIcon, PrevIcon } from './Icons.jsx';

// Full-screen photo viewer: Esc closes, ←/→ step through, click outside the photo closes.
// Rendered into <body> through a portal: .works uses content-visibility (contain), which would otherwise
// trap this position:fixed overlay inside the section and clip it.
export default function Lightbox({ title = 'ดูรูปเต็มจอ', items, index, onIndex, onClose }) {
  const closeRef = useRef(null);
  const thumbs = useRef(null);
  const item = items[index];
  const step = d => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });

  // warm the cache for the neighbours so ←/→ feel instant
  useEffect(() => {
    [1, -1].forEach(d => { new Image().src = items[(index + d + items.length) % items.length].src; });
  }, [index, items]);

  // keep the current thumbnail in sight
  useEffect(() => {
    thumbs.current.children[index].scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);

  // lock page scroll and move focus into the dialog while it is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, []);

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={title} onClick={e => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} className="lb-close" aria-label="ปิด" onClick={onClose}><CloseIcon /></button>
      <button className="lb-nav prev" aria-label="รูปก่อนหน้า" onClick={() => step(-1)}><PrevIcon size={26} /></button>
      <figure key={item.src} className="lb-fig">
        <img src={item.src} alt={item.alt} />
        <figcaption>{item.alt}<span>{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="lb-nav next" aria-label="รูปถัดไป" onClick={() => step(1)}><NextIcon size={26} /></button>
      <div className="lb-thumbs" ref={thumbs}>
        {items.map((x, n) => (
          <button key={x.src} aria-label={x.alt} aria-current={n === index ? 'true' : undefined} onClick={() => onIndex(n)}><img src={x.xs} alt="" width="96" height="64" /></button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
