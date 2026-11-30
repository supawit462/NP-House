import { useEffect, useState } from 'react';
import { CONTACT, NAV, tel } from '../data.js';
import { CloseIcon, MenuIcon } from './Icons.jsx';
import Pill from './Pill.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');
  useEffect(() => {
    // the section crossing the middle of the screen is the current one
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: '-50% 0px -50% 0px' });
    NAV.forEach(([h]) => io.observe(document.querySelector(h)));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="header">
      <div className="bar">
        <a className="brand" href="#top"><img src="images/logo.webp" width="46" height="46" alt="" /><span>NP HOUSE <small>1981</small></span></a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="เมนูหลัก">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}
        </nav>
        <Pill href={tel(CONTACT.phones[0])}>{CONTACT.phones[0]}</Pill>
        <button className="burger" aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <CloseIcon /> : <MenuIcon />}</button>
      </div>
    </header>
  );
}
