import { useRef, useState } from 'react';
import { DESIGNS } from '../data.js';
import { HomeIcon, ZoomIcon } from './Icons.jsx';
import Lightbox from './Lightbox.jsx';
import Photo from './Photo.jsx';
import Lines from './Lines.jsx';
import Pill from './Pill.jsx';

// Section 3: the cards switch the big picture; the big picture opens full screen
export default function Designs() {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(null);
  const stage = useRef(null);
  const d = DESIGNS[n];
  return (
    <section className="designs" id="designs">
      <div className="wrap split">
        <button ref={stage} className="stage" onClick={() => setOpen(n)} aria-label={`ดูเต็มจอ ${d.alt}`}>
          <Photo key={d.src} p={d} />
          <span className="cap"><i><ZoomIcon size={18} /></i><span>{d.name}<small>ภาพจำลอง กดเพื่อดูเต็มจอ</small></span></span>
        </button>
        <div className="m">
          <span className="eyebrow">แบบบ้าน</span>
          <Lines lines={['สง่างามตั้งแต่หน้าบ้าน', 'ถึงโถงรับแขก']} />
          <p className="lead">บ้านแนวคลาสสิก ซุ้มโค้ง หลังคากระเบื้อง และโทนสีอบอุ่น เลือกดูทีละแบบได้เลย</p>
          <div className="ctas"><Pill href="#contact">สอบถามแบบบ้าน</Pill><a className="plain" href="#works">ดูแบบบ้านทั้งหมด</a></div>
          <div className="cards">
            {DESIGNS.map((x, i) => (
              <button key={x.src} style={{ '--n': i }} aria-pressed={i === n} onClick={() => setN(i)}>
                <b>{x.name}</b><span>{x.note}</span><em><i><HomeIcon size={18} /></i>{x.foot}</em>
              </button>
            ))}
          </div>
        </div>
      </div>
      {open !== null && <Lightbox items={DESIGNS} index={open} onIndex={setOpen} onClose={() => { setOpen(null); stage.current?.focus(); }} />}
    </section>
  );
}
